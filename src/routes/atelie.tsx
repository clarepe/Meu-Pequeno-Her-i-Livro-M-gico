import { MagicPreview } from "@/components/magic-order";
import { sitePath } from "@/lib/site-path";
import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { verifyAtelierOwner, startLocalDemo, isLocalDemo, endLocalDemo } from "@/lib/atelier-auth";
import { supabase, isSupabaseConfigured } from "@/integrations/supabase/client";
import { books } from "@/data/books";

export const Route = createFileRoute("/atelie")({
  head: () => ({ meta: [{ title: "Ateliê de histórias" }, { name: "robots", content: "noindex,nofollow" }] }),
  component: ProtectedAtelier,
});

const stories: Record<string, string[]> = {
  espaco: ["Uma carta das estrelas chegou para {nome}.","{nome} preparou um foguete para uma viagem especial.","A Terra ficou pequena pela janela.","Na Lua, {nome} encontrou um robô perdido.","Juntos, seguiram um mapa luminoso.","Uma chuva de meteoros exigiu coragem.","Encontraram uma estação espacial cheia de amigos.","O robô reencontrou sua família.","{nome} voltou para casa com uma estrela de lembrança.","A amizade brilhava mais forte que qualquer estrela."],
  dinossauros: ["{nome} encontrou um mapa de um vale secreto.","Uma trilha levou a uma floresta gigante.","Um pequeno dinossauro apareceu entre as folhas.","{nome} descobriu que ele estava perdido.","Os dois atravessaram um rio de pedras.","Uma tempestade os levou a uma caverna.","Luzes mágicas mostraram o caminho.","O pequeno dinossauro reencontrou sua família.","{nome} recebeu uma folha dourada de presente.","A aventura ensinou que cuidar dos amigos é especial."],
  oceano: ["{nome} descobriu uma concha que cantava.","Um barco mágico levou {nome} ao mar.","Golfinhos mostraram o caminho para um reino submerso.","Uma tartaruga precisava encontrar sua casa.","{nome} nadou por um jardim de corais.","Uma baleia gentil ajudou na travessia.","O reino do oceano revelou um tesouro de pérolas.","A tartaruga reencontrou seus amigos.","{nome} voltou à praia com a concha mágica.","O mar guardou para sempre aquela amizade."],
  castelo: ["{nome} sonhou com um castelo nas nuvens.","Uma carta dourada chegou ao quarto de {nome}.","Uma trilha de flores mostrou o caminho.","Borboletas guiaram {nome} pelo jardim encantado.","Um unicórnio perdido pediu ajuda.","Juntos atravessaram uma ponte de nuvens.","A rainha os recebeu no salão das luzes.","Uma festa celebrou a gentileza de {nome}.","{nome} ganhou uma estrela dourada.","De volta ao lar, {nome} guardou a magia no coração."],
};
const catalog = books;
type Art = { image:string; mode:"mock"|"live" };
type Page = { text:string; art:Art|null; approved:boolean };
const makePages = (id:string):Page[] => (stories[id] || stories.castelo).map(text=>({text,art:null,approved:false}));
const button = "rounded-xl bg-primary px-4 py-3 font-bold text-primary-foreground disabled:opacity-40";
const field = "w-full rounded-xl border border-input bg-background p-3";
const panel = "rounded-3xl border border-border bg-card p-5 shadow-sm";
async function raster(source:string, transparent:boolean):Promise<string>{
  const image = new Image();
  image.src=source;
  await image.decode();
  const canvas=document.createElement("canvas");
  const scale=Math.min(1,1024/Math.max(image.width,image.height));
  canvas.width=Math.max(1,Math.round(image.width*scale));
  canvas.height=Math.max(1,Math.round(image.height*scale));
  const ctx=canvas.getContext("2d");
  if(!ctx)throw new Error("Canvas indisponível.");
  if(!transparent){ctx.fillStyle="#fff";ctx.fillRect(0,0,canvas.width,canvas.height);}
  ctx.drawImage(image,0,0,canvas.width,canvas.height);
  const result=canvas.toDataURL(transparent?"image/webp":"image/jpeg",.85);
  if(!/^data:image\/(png|jpeg|webp);base64,/.test(result)||result.length>2796200)throw new Error("Imagem maior que 2 MB.");
  return result;
}
export function ProtectedAtelier(){
  const [allowed,setAllowed]=useState(false);
  const [demo,setDemo]=useState(false);
  useEffect(()=>{
    if(new URLSearchParams(window.location.search).get("demo")==="1" || isLocalDemo()){startLocalDemo();setDemo(true);setAllowed(true);return;}
    if(!isSupabaseConfigured){window.location.replace(sitePath("/login"));return;}
    let active=true;
    let revision=0;
    async function check(){
      const current=++revision;
      try{
        const user=await verifyAtelierOwner();
        if(!active||current!==revision)return;
        if(!user){setAllowed(false);window.location.replace(sitePath("/login"));return;}
        setAllowed(true);
      }catch{if(active&&current===revision){setAllowed(false);window.location.replace(sitePath("/login"));}}
    }
    try {
    const {data:{subscription}}=supabase.auth.onAuthStateChange((event,session)=>{
      if(event==="SIGNED_OUT"||!session){revision++;setAllowed(false);if(event==="SIGNED_OUT")window.location.replace(sitePath("/login"));}
      else setTimeout(()=>{if(active)void check();},0);
    });
    void check();
    return()=>{active=false;subscription.unsubscribe();};
    } catch { if(active)window.location.replace(sitePath("/login")); return()=>{active=false;}; }
  },[]);
  if(!allowed)return <main className="grid min-h-screen place-items-center bg-background"><p role="status">Verificando acesso privado…</p></main>;
  return <Atelier demo={demo}/>;
}
function Atelier({demo}:{demo:boolean}){
  const [book,setBook]=useState("castelo");
  const [name,setName]=useState("Alex");
  const [style,setStyle]=useState("Animação 3D cinematográfica");
  const [photo,setPhoto]=useState("");
  const [character,setCharacter]=useState<Art|null>(null);
  const [approved,setApproved]=useState(false);
  const [pages,setPages]=useState<Page[]>(()=>makePages("castelo"));
  const [index,setIndex]=useState(0);
  const [busy,setBusy]=useState(false);
  const [message,setMessage]=useState("Use somente imagens fictícias durante os testes.");
  const [live,setLive]=useState(false);
  const [local,setLocal]=useState(demo);
  const [token,setToken]=useState("");
  const [cost,setCost]=useState(false);
  const title=catalog.find(b=>b.id===book)?.title||"História";
  const personalize=(text:string)=>text.replaceAll("{nome}",name.trim()||"Alex");
  async function invoke(mode:"character"|"scene",prompt:string):Promise<Art>{
    if(demo||local){
      const selected=catalog.find(b=>b.id===book)!;
      const canvas=document.createElement("canvas");canvas.width=1000;canvas.height=750;
      const ctx=canvas.getContext("2d");if(!ctx)throw new Error("Canvas indisponível.");
      const load=async(src:string)=>{const img=new Image();img.src=src;await img.decode();return img;};
      const pageMatch=prompt.match(/Página (\d+)/);const sceneNumber=pageMatch?((Number(pageMatch[1])-1)%3)+1:1;
      const bg=await load(sitePath(mode==="scene"?"/images/cenas/"+selected.id+"-"+sceneNumber+".svg":selected.image));
      const scale=Math.max(1000/bg.width,750/bg.height);
      ctx.drawImage(bg,(1000-bg.width*scale)/2,(750-bg.height*scale)/2,bg.width*scale,bg.height*scale);
      if(mode==="scene"&&character){const img=await load(character.image);ctx.save();ctx.beginPath();ctx.ellipse(220,490,115,145,0,0,Math.PI*2);ctx.clip();ctx.drawImage(img,105,345,230,290);ctx.restore();}
      ctx.fillStyle="#452b66";ctx.fillRect(0,0,1000,58);ctx.fillStyle="#fff";ctx.font="bold 24px sans-serif";ctx.fillText("DEMONSTRAÇÃO LOCAL — "+(mode==="scene"?"Cena":"Personagem"),24,38);
      return {image:canvas.toDataURL("image/webp",.85),mode:"mock"};
    }
    const {data:sessionData,error:sessionError}=await supabase.auth.getSession();
    if(sessionError||!sessionData.session||!await verifyAtelierOwner())throw new Error("Sessão inválida. Entre novamente.");
    const {data,error}=await supabase.functions.invoke("generate-character",{
      body:{mode,prompt,photo:photo||undefined,character:mode==="scene"?character?.image:undefined,style,approvedCost:live&&cost},
      headers:{Authorization:"Bearer "+sessionData.session.access_token,...(live?{"x-generation-token":token}:{})},
    });
    if(error)throw new Error("A Edge Function não respondeu: "+error.message);
    if(!data?.success||!["mock","live"].includes(data.mode)||typeof data.image!=="string"||!/^data:image\/(png|jpeg|webp|svg\+xml);base64,[A-Za-z0-9+/=]+$/.test(data.image))throw new Error(data?.error||"Resposta inválida.");
    return {image:await raster(data.image,mode==="character"),mode:data.mode};
  }
  async function upload(file:File|undefined){
    if(!file||demo)return;
    setBusy(true);
    try{
      if(!["image/png","image/jpeg","image/webp"].includes(file.type)||file.size>10485760)throw new Error("Escolha PNG, JPEG ou WebP de até 10 MB.");
      const url=URL.createObjectURL(file);
      try{setPhoto(await raster(url,false));}finally{URL.revokeObjectURL(url);}
      setCharacter(null);setApproved(false);setPages(p=>p.map(x=>({...x,art:null,approved:false})));
      setMessage("Foto importada. Gere o personagem.");
    }catch(e){setMessage(e instanceof Error?e.message:"Erro de upload.");}finally{setBusy(false);}
  }
  async function generateCharacter(){
    if((!photo&&!demo&&!local)||busy)return;
    setBusy(true);setMessage("Gerando personagem...");
    try{const art=await invoke("character","Protagonista "+name+" de "+title+". Corpo inteiro, roupa temática, preservar referência.");setCharacter(art);setApproved(false);setPages(p=>p.map(x=>({...x,art:null,approved:false})));setMessage("Personagem produzido em modo "+art.mode+". Revise e aprove.");}
    catch(e){setMessage(e instanceof Error?e.message:"Erro de geração.");}finally{setBusy(false);}
  }
  async function generateScenes(all:boolean){
    if(!approved||!character||busy)return;
    setBusy(true);
    try{
      const targets=all?pages.map((p,i)=>p.art?-1:i).filter(i=>i>=0):[index];
      for(const i of targets){
        setIndex(i);setMessage("Gerando página "+(i+1)+"...");
        const art=await invoke("scene",title+". Página "+(i+1)+": "+personalize(pages[i].text)+". Use o personagem aprovado integrado à ação; sem texto.");
        setPages(p=>p.map((x,j)=>j===i?{...x,art,approved:false}:x));
      }
      setMessage("Ilustrações incorporadas. Revise e aprove as páginas.");
    }catch(e){setMessage(e instanceof Error?e.message:"Erro de geração.");}finally{setBusy(false);}
  }
  function printBook(){
    if(!pages.every(p=>p.approved&&p.art))return;
    window.print();
  }
  return <div className="min-h-screen bg-background p-5 text-foreground">
    <style>{`@media print { @page { size: A4 landscape; margin: 12mm; } .atelier-screen {display:none!important} .atelier-print {display:block!important} .atelier-page {break-after:page;text-align:center;break-inside:avoid} .atelier-page:last-child {break-after:auto} .atelier-page img {max-width:100%;max-height:135mm;object-fit:contain} }`}</style>
    <div className="atelier-screen mx-auto max-w-7xl">
      <header className="mb-5 rounded-3xl bg-primary p-6 text-primary-foreground"><h1 className="font-display text-3xl font-bold">Meu Pequeno Sonhador — Ateliê IA</h1><p>{demo?"Demonstração pública · sem dados reais":"Produção de livros ilustrados · acesso privado"}</p><button className="mt-3 rounded-xl border border-current px-4 py-2 font-bold" onClick={async()=>{try{if(demo){endLocalDemo();window.location.replace(sitePath("/login"));return;}const {error}=await supabase.auth.signOut();if(error)throw error;window.location.replace(sitePath("/login"));}catch{setMessage("Não foi possível sair. Tente novamente.");}}}>Sair</button></header>
      <p className="mb-5 rounded-xl border border-border bg-card p-3 text-sm">Use fotos fictícias durante a validação. Para fotos reais, obtenha autorização do responsável e revise a privacidade do provedor. A simulação não é arte profissional e não consome créditos.</p>
      <div className="grid gap-5 lg:grid-cols-[270px_minmax(0,1fr)_280px]">
        <section className={panel+" space-y-4"}>
          <h2 className="font-display text-xl font-bold">Personagem</h2>
          <label className="block">História<select className={field} disabled={busy} value={book} onChange={e=>{setBook(e.target.value);setPages(makePages(e.target.value));setIndex(0);setCharacter(null);setApproved(false);}}>{catalog.map(b=><option key={b.id} value={b.id}>{b.title}</option>)}</select></label>
          <label className="block">Nome<input className={field} value={name} disabled={busy||demo} maxLength={60} onChange={e=>{setName(e.target.value);setPages(p=>p.map(x=>({...x,approved:false})));}}/></label>
          <label className="block">Estilo<select className={field} value={style} disabled={busy} onChange={e=>{setStyle(e.target.value);setApproved(false);}}><option>Animação 3D cinematográfica</option><option>Aquarela infantil</option><option>Pintura digital</option></select></label>
          {!demo&&<label className="block">Foto de referência<input className="block w-full text-sm" type="file" accept="image/png,image/jpeg,image/webp" disabled={busy} onChange={e=>{void upload(e.target.files?.[0]);e.target.value="";}}/></label>}
          {photo&&<img src={photo} alt="Referência" className="mx-auto max-h-32 rounded-xl"/>}
          <button className={button+" w-full"} disabled={(!photo&&!demo&&!local)||busy} onClick={()=>void generateCharacter()}>Gerar personagem</button>
          {character&&<><img src={character.image} alt="Personagem gerado" className="w-full rounded-xl bg-muted"/><p className="text-sm">{character.mode==="mock"?"Amostra — simulação":"Gerado por IA"}</p><button className={button+" w-full"} disabled={busy||approved} onClick={()=>setApproved(true)}>{approved?"Personagem aprovado":"Aprovar personagem"}</button></>}
        </section>
        <section className={panel}>
          <h2 className="mb-4 text-center font-display text-2xl font-bold">{title}</h2>
          <div className="flex items-center justify-between gap-2"><button disabled={busy||index===0} onClick={()=>setIndex(i=>i-1)}>← Anterior</button><strong>{index+1}/10</strong><button disabled={busy||index===9} onClick={()=>setIndex(i=>i+1)}>Próxima →</button></div>
          <article className="mt-4 overflow-hidden rounded-2xl border-2 border-primary/30 bg-background">
            {pages[index].art?<img className="aspect-[4/3] w-full object-contain" src={pages[index].art!.image} alt={"Ilustração da página "+(index+1)}/>:<figure className="relative"><img className="aspect-[4/3] w-full object-contain" src={sitePath(catalog.find(b=>b.id===book)?.previewImage || "/images/previa-castelo.svg")} alt="Referência artística do tema"/><figcaption className="bg-muted p-2 text-center text-xs text-muted-foreground">Referência do tema — gere a cena personalizada desta página</figcaption></figure>}
            <p className="p-5 text-center font-display text-xl">{personalize(pages[index].text)}</p>
          </article>
          <div className="mt-4 grid grid-cols-5 gap-2">{pages.map((p,i)=><button key={i} disabled={busy} onClick={()=>setIndex(i)} className={"overflow-hidden rounded-lg border p-1 text-xs "+(i===index?"ring-2 ring-primary":"")} >{p.art&&<img src={p.art.image} alt="" className="aspect-[4/3] w-full object-contain"/>}{i+1} · {p.approved?"✓":p.art?"Revisar":"Pendente"}</button>)}</div>
        </section>
        <section className={panel+" space-y-4"}>
          <h2 className="font-display text-xl font-bold">Produção</h2>
          <label className="block">Narrativa<textarea className={field} rows={5} disabled={busy||demo} value={pages[index].text} onChange={e=>setPages(p=>p.map((x,j)=>j===index?{...x,text:e.target.value,approved:false}:x))}/></label>
          {!demo&&<label className="block text-sm"><input type="checkbox" checked={local} disabled={busy} onChange={e=>{setLocal(e.target.checked);setLive(false);setCost(false);}}/> Simulação local sem servidor</label>}
          {!demo&&!local&&<label className="block text-sm"><input type="checkbox" checked={live} disabled={busy} onChange={e=>{setLive(e.target.checked);setCost(false);}}/> Autorizar modo real, se configurado</label>}
          {live&&<><input className={field} type="password" placeholder="Token privado de geração" value={token} disabled={busy} onChange={e=>setToken(e.target.value)}/><label className="block text-sm"><input type="checkbox" checked={cost} disabled={busy} onChange={e=>setCost(e.target.checked)}/> Autorizo consumo de créditos</label></>}
          <button className={button+" w-full"} disabled={busy||!approved||(live&&(!token||!cost))} onClick={()=>void generateScenes(false)}>Gerar cena da página</button>
          <button className={button+" w-full"} disabled={busy||!approved||(live&&(!token||!cost))} onClick={()=>{if(!live||window.confirm("Gerar todas as páginas pendentes com consumo de créditos?"))void generateScenes(true);}}>Gerar páginas pendentes</button>
          <button className={button+" w-full"} disabled={busy||!pages[index].art||pages[index].approved} onClick={()=>setPages(p=>p.map((x,j)=>j===index?{...x,approved:true}:x))}>Aprovar página</button>
          <p>{pages.filter(p=>p.approved).length}/10 aprovadas</p>
          <button className={button+" w-full"} disabled={busy||!pages.every(p=>p.approved&&p.art)} onClick={printBook}>Exportar PDF</button>
          <p role="status" className="rounded-xl bg-muted p-3 text-sm">{message}</p>
        </section>
      </div>
    </div>
    <div className="atelier-screen mx-auto mt-8 max-w-4xl"><MagicPreview book={catalog.find(b=>b.id===book)||catalog[0]!} childName={name} dedication="Uma história feita com carinho."/></div>
    <div className="atelier-print hidden">{pages.map((p,i)=><article className="atelier-page" key={i}>{p.art&&<img src={p.art.image} alt=""/>}<h2>{i===0?title:"Página "+(i+1)}</h2><p>{personalize(p.text)}</p>{p.art?.mode==="mock"&&<small>AMOSTRA — SIMULAÇÃO</small>}</article>)}</div>
  </div>;
}
