import { useEffect, useRef, useState } from "react";
import { BOOK_PRICE, type Book } from "@/data/books";
import { sitePath } from "@/lib/site-path";
import { createWhatsAppOrderUrl } from "@/lib/order";
import { BookOpen, ChevronLeft, ChevronRight, Sparkles, Copy, Download, MessageCircle, ShieldCheck } from "lucide-react";

type PreviewProps = {book:Book;childName:string;dedication:string};
const pixKey=(import.meta.env.VITE_PIX_KEY||"").trim();
const pixPayload=(import.meta.env.VITE_PIX_PAYLOAD||"").trim();
const pixQrEnabled=import.meta.env.VITE_PIX_QR_ENABLED==="true";
const delivery=(import.meta.env.VITE_ORDER_DELIVERY||"A combinar após confirmação do pagamento").trim();
const action="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 font-extrabold text-primary-foreground disabled:opacity-50";
const outline="inline-flex items-center justify-center gap-2 rounded-full border border-primary/40 px-4 py-3 font-bold text-primary disabled:opacity-40";

const chapters: Record<string, [string,string,string]> = {
  espaco: ["Uma noite, {nome} encontrou uma carta luminosa no jardim. O foguete das estrelas esperava por uma grande aventura.", "Na Lua, {nome} ouviu o pedido de um pequeno robô perdido. Juntos, seguiram o brilho dos planetas.", "A estação espacial iluminou o céu. {nome} ajudou o novo amigo a voltar para casa e descobriu que a amizade brilha mais do que qualquer estrela."],
  dinossauros: ["Ao abrir um mapa dourado, {nome} descobriu um vale secreto onde viviam dinossauros gentis.", "À beira de um rio cintilante, {nome} ajudou um pequeno dinossauro a atravessar as pedras.", "Quando a família de dinossauros se reuniu, {nome} recebeu uma folha dourada e guardou para sempre a lembrança daquela amizade."],
  oceano: ["Uma concha encantada levou {nome} a um oceano de corais luminosos, onde uma baleia gentil esperava.", "Entre peixinhos coloridos, {nome} encontrou uma tartaruga que precisava voltar para casa.", "O reino do mar revelou uma pérola brilhante. {nome} descobriu que o verdadeiro tesouro era cuidar dos amigos."],
  castelo: ["Uma carta dourada convidou {nome} para conhecer um castelo que flutuava entre as nuvens.", "Sobre uma ponte de luz, {nome} seguiu as estrelas e descobriu o caminho para o reino encantado.", "No salão dourado, o reino celebrou a coragem e a gentileza de {nome}. A magia daquela amizade voltou para casa junto com a criança."],
};
const stops=["Capa","Dedicatória","Cena 1","Cena 2","Cena 3","Contracapa"];
export function MagicPreview({book,childName,dedication}:PreviewProps){
  const [spread,setSpread]=useState(0);
  const [photo,setPhoto]=useState("");
  const [consent,setConsent]=useState(false);
  const [error,setError]=useState("");
  const [expanded,setExpanded]=useState(false);
  const photoRef=useRef("");
  const readerRef=useRef<HTMLElement>(null);
  useEffect(()=>()=>{if(photoRef.current)URL.revokeObjectURL(photoRef.current);},[]);
  useEffect(()=>{if(!expanded)return;const key=(e:KeyboardEvent)=>{if(e.key==="Escape")setExpanded(false);if(e.key==="ArrowRight")setSpread(p=>Math.min(5,p+1));if(e.key==="ArrowLeft")setSpread(p=>Math.max(0,p-1));};window.addEventListener("keydown",key);const old=document.body.style.overflow;document.body.style.overflow="hidden";readerRef.current?.focus();return()=>{window.removeEventListener("keydown",key);document.body.style.overflow=old;};},[expanded]);
  const name=childName.trim()||"Seu pequeno";
  const narrative=chapters[book.id]||chapters.castelo;
  const scene=spread>=2&&spread<=4;
  const text=scene?narrative[spread-2].replaceAll("{nome}",name):"";
  const art=scene?sitePath("/images/cenas/"+book.id+"-"+(spread-1)+".svg"):sitePath(book.image);
  function clear(){if(photoRef.current)URL.revokeObjectURL(photoRef.current);photoRef.current="";setPhoto("");}
  function upload(file?:File){if(!file)return;if(!consent||!["image/png","image/jpeg","image/webp"].includes(file.type)||file.size>10485760){setError("Escolha uma foto autorizada PNG, JPEG ou WebP de até 10 MB.");return;}clear();photoRef.current=URL.createObjectURL(file);setPhoto(photoRef.current);setError("");setSpread(2);}
  return <section className="premium-reader" aria-label="Prévia do livro">
    <div className="reader-intro"><span>✦ &nbsp; Edição personalizada &nbsp; ✦</span><h3>Abra um mundo de magia</h3><p>Uma pequena amostra da grande aventura de {name}.</p></div>
    <div className={expanded?"reader-overlay":"reader-inline"}><section ref={readerRef} tabIndex={-1} role={expanded?"dialog":undefined} aria-modal={expanded||undefined} aria-label="Leitor de histórias" className="reader-shell">
      <div className="reader-toolbar"><span><BookOpen size={17}/> {book.title}</span><button type="button" onClick={()=>setExpanded(v=>!v)}>{expanded?"✕ Fechar leitura":"⛶ Tela cheia"}</button></div>
      <div className="premium-spread" key={book.id+"-"+spread}>
        <div className="premium-art"><img src={art} alt={scene?"Cenário ilustrado da "+stops[spread]:book.imageAlt}/>
        {scene&&<div className={"hero-medallion theme-"+book.id}>{photo?<img src={photo} alt="Foto de referência"/>:<img src={sitePath(book.image)} alt="Personagem ilustrativo"/>}<span aria-hidden="true">{book.id==="espaco"?"✧":book.id==="castelo"?"♛":book.id==="oceano"?"✦":"❋"}</span></div>}
        {!scene&&<div className="premium-cover-caption"><small>Meu Pequeno Herói</small><strong>{name}</strong><span>{book.coverSuffix}</span></div>}
        <span className="art-page-number">{spread+1} · {stops[spread]}</span></div>
        <div className="premium-paper"><div className="paper-corner top">❦</div><div className="paper-corner bottom">❦</div><div className="paper-heading">✦ &nbsp; {scene?"Capítulo "+(spread-1):stops[spread]} &nbsp; ✦</div>
        {scene?<><h4>{["O começo da aventura","Um encontro especial","A magia da amizade"][spread-2]}</h4><p className="literary-copy">{text}</p></>:spread===1?<><h4>Para {name}</h4><p className="dedication-copy">{dedication.trim()||"Que cada página seja uma porta para um mundo de sonhos, carinho e imaginação."}</p></>:spread===5?<><h4>Até a próxima aventura!</h4><p>Uma história feita para guardar no coração. O livro completo é criado especialmente para {name}.</p></>:<><h4>{book.title}</h4><p>Uma aventura protagonizada por {name}, escrita para celebrar a imaginação e a coragem.</p></>}
        <div className="paper-flourish">✧ ─ ❦ ─ ✧</div><small className="paper-page-number">{spread*2+2}</small></div>
      </div>
      <div className="reader-controls"><button type="button" disabled={spread===0} onClick={()=>setSpread(p=>p-1)}><ChevronLeft size={18}/> Anterior</button><span aria-live="polite">{stops[spread]} · {spread+1}/6</span><button type="button" disabled={spread===5} onClick={()=>setSpread(p=>p+1)}>Próxima <ChevronRight size={18}/></button></div>
      <nav aria-label="Páginas da prévia" className="reader-stops">{stops.map((label,i)=><button type="button" key={label} aria-current={i===spread?"page":undefined} onClick={()=>setSpread(i)}>{label}</button>)}</nav>
    </section></div>
    <div className="reader-photo"><label className="flex items-start gap-2 text-sm"><input type="checkbox" checked={consent} onChange={e=>{setConsent(e.target.checked);if(!e.target.checked)clear();}}/> Tenho autorização do responsável para testar a foto neste navegador.</label><label className="mt-3 block text-sm font-bold">Experimente o rostinho na história<input type="file" className="mt-2 block w-full text-xs" disabled={!consent} accept="image/png,image/jpeg,image/webp" onChange={e=>{upload(e.target.files?.[0]);e.target.value="";}}/></label>{photo&&<button type="button" onClick={clear} className="mt-2 underline text-sm">Remover foto</button>}{error&&<p role="alert" className="text-sm text-destructive">{error}</p>}<p className="mt-3 text-xs text-muted-foreground">A foto permanece no navegador. A moldura é uma prévia, não uma transformação por IA.</p></div>
  </section>;
}
type CheckoutProps=PreviewProps & {age:string;onBack:()=>void};
type Certificate={id:string;date:string;method:"pix"|"atendimento";proof:boolean};
export function MagicCheckout({book,childName,dedication,age,onBack}:CheckoutProps){
  const [method,setMethod]=useState<"pix"|"atendimento">(pixPayload||pixKey?"pix":"atendimento");
  const [proof,setProof]=useState<File|null>(null);
  const [certificate,setCertificate]=useState<Certificate|null>(null);
  const [notice,setNotice]=useState("");
  const certRef=useRef<HTMLDivElement>(null);
  const ageText=age+" "+(age==="1"?"ano":"anos");
  async function copy(value:string){try{await navigator.clipboard.writeText(value);setNotice("Copiado! Confira o destinatário e o valor no aplicativo do banco.");}catch{setNotice("Não foi possível copiar. Selecione e copie o código manualmente.");}}
  function confirm(){setNotice("");setCertificate({id:"MPH-"+crypto.randomUUID().toUpperCase(),date:new Date().toLocaleString("pt-BR",{timeZone:"America/Sao_Paulo"}),method,proof:!!proof});}
  const whatsapp=()=>{const url=new URL(createWhatsAppOrderUrl({childName,age,bookTitle:book.title,dedication}));if(certificate)url.searchParams.set("text",url.searchParams.get("text")+"\n\n*Certificado do pedido:* "+certificate.id+"\n*Data:* "+certificate.date+"\n*Forma:* "+(certificate.method==="pix"?"PIX":"Atendimento")+"\n*Status:* Aguardando confirmação do proprietário\n*Prazo:* "+delivery+"\n"+(certificate.proof?"Vou anexar manualmente o comprovante de pagamento nesta conversa.":"Gostaria de confirmar os próximos passos."));return url.toString();};
  async function download(){
    if(!certificate)return;
    try{const {jsPDF}=await import("jspdf");const pdf=new jsPDF();pdf.setFillColor(255,249,238);pdf.rect(0,0,210,297,"F");pdf.setDrawColor(185,145,72);pdf.rect(10,10,190,277);pdf.rect(13,13,184,271);pdf.setLineWidth(.5);for(const x of [18,192])for(const y of [18,279])pdf.circle(x,y,2);pdf.setTextColor(84,49,111);pdf.setFont("times","bold");pdf.setFontSize(25);pdf.text("Certificado de Pedido Mágico",105,30,{align:"center"});pdf.setFont("helvetica","normal");pdf.setFontSize(11);const lines=["Meu Pequeno Herói — Livro Mágico","Código: "+certificate.id,"Data: "+certificate.date,"Nome: "+childName,"Idade: "+ageText,"História: "+book.title,"Dedicatória: "+(dedication.trim()||"Sem dedicatória"),"Valor: "+BOOK_PRICE,"Forma: "+(certificate.method==="pix"?"PIX":"Atendimento"),"Status: aguardando confirmação do proprietário","Após confirmação: em produção mágica","Prazo: "+delivery,"Este certificado não comprova pagamento."];let y=48;for(const line of lines){const wrapped=pdf.splitTextToSize(line,164);pdf.text(wrapped,23,y);y+=wrapped.length*6+4;}pdf.save(certificate.id+".pdf");}catch{setNotice("Não foi possível baixar. Use a opção imprimir.");}
  }
  return <section className="premium-checkout magic-checkout mx-auto max-w-5xl rounded-3xl border border-border bg-card p-5 sm:p-8">
    <button type="button" className="mb-5 text-sm font-bold text-primary underline" onClick={onBack}>← Voltar à personalização</button>
    <div className="grid gap-6 md:grid-cols-2">
      <div><p className="text-xs font-bold uppercase tracking-widest text-primary">Seu pedido mágico</p><h2 className="font-display text-3xl font-bold text-secondary">{book.title}</h2><div className="relative mt-4 max-w-64 overflow-hidden rounded-2xl"><img src={sitePath(book.image)} alt={book.imageAlt}/><div className="absolute inset-x-0 bottom-0 bg-secondary/90 p-3 text-center text-secondary-foreground font-display text-xl">{childName}</div></div><dl className="mt-4 space-y-2 text-sm"><div><dt className="font-bold">Nome e idade</dt><dd>{childName} · {ageText}</dd></div><div><dt className="font-bold">Dedicatória</dt><dd>{dedication.trim()||"Sem dedicatória"}</dd></div></dl><p className="mt-4 font-display text-3xl font-bold text-primary">{BOOK_PRICE}</p></div>
      <div className="space-y-4"><h3 className="font-display text-2xl font-bold text-secondary">Como deseja finalizar?</h3><label className="flex gap-2 rounded-xl border p-4"><input type="radio" checked={method==="pix"} disabled={!!certificate} onChange={()=>setMethod("pix")}/> PIX instantâneo</label><label className="flex gap-2 rounded-xl border p-4"><input type="radio" checked={method==="atendimento"} disabled={!!certificate} onChange={()=>setMethod("atendimento")}/> Atendimento pelo WhatsApp</label>
      {method==="pix"&&<div className="space-y-3 rounded-2xl bg-muted p-4"><ShieldCheck className="text-primary"/>{pixKey||pixPayload?<><p className="text-sm">Confira o destinatário e pague exatamente {BOOK_PRICE} pelo aplicativo do seu banco.</p>{pixKey&&<><input readOnly value={pixKey} className="w-full rounded-lg border bg-background p-2 text-sm"/><button type="button" className={outline} onClick={()=>void copy(pixKey)}><Copy size={16}/>Copiar Chave PIX</button></>}{pixPayload&&<>{pixQrEnabled&&<figure className="mx-auto w-fit rounded-xl bg-white p-3 text-center"><img src={sitePath("/images/pix-payment.svg")} width={224} height={224} alt="QR Code PIX do pedido"/><figcaption className="mt-2 text-xs text-slate-700">Escaneie no aplicativo do banco e confira o destinatário e R$ 29,90.</figcaption></figure>}<textarea readOnly value={pixPayload} className="w-full rounded-lg border bg-background p-2 text-xs"/><button type="button" className={outline} onClick={()=>void copy(pixPayload)}>Copiar PIX copia e cola</button></>}<p className="text-xs">O código precisa ser conferido no banco. Nenhuma confirmação automática é realizada.</p></>:<p className="text-sm">Solicite a chave PIX oficial pelo WhatsApp. Ainda não há chave configurada nesta página.</p>}<label className="block text-sm font-bold">Comprovante (opcional, apenas local)<input disabled={!!certificate} type="file" accept="image/png,image/jpeg,image/webp,application/pdf" className="mt-2 block w-full text-xs" onChange={e=>{const f=e.target.files?.[0];if(f&&(!["image/png","image/jpeg","image/webp","application/pdf"].includes(f.type)||f.size>10485760)){setProof(null);setNotice("Arquivo inválido ou maior que 10 MB.");}else setProof(f||null);e.target.value="";}}/></label>{proof&&<div className="space-y-2"><p className="text-xs">Selecionado: {proof.name}. Anexe o arquivo manualmente no WhatsApp.</p><button type="button" className={outline} onClick={async()=>{try{if(!navigator.canShare?.({files:[proof]})){setNotice("Abra o WhatsApp e anexe o arquivo manualmente.");return;}await navigator.share({files:[proof],title:"Comprovante do pedido"});}catch{setNotice("Você pode anexar o comprovante diretamente no WhatsApp.");}}}>Compartilhar arquivo do comprovante</button></div>}</div>}
      {!certificate&&<button type="button" className={action+" w-full"} onClick={confirm}><Sparkles size={18}/>Gerar certificado do pedido</button>}<a className={outline+" w-full"} href={whatsapp()} target="_blank" rel="noreferrer"><MessageCircle size={18}/>Montar pedido no WhatsApp</a>{notice&&<p role="status" className="text-sm">{notice}</p>}</div>
    </div>
    {certificate&&<div className="mt-8"><div ref={certRef} id="magic-certificate" className="magic-certificate"><div className="certificate-seal" aria-label="Selo editorial">✦<small>EDIÇÃO<br/>PERSONALIZADA</small></div><div className="magic-ornament">✦ ❦ ✦</div><BookOpen className="mx-auto text-primary"/><h2 className="font-display text-3xl font-bold text-secondary">Certificado de Pedido Mágico</h2><p className="break-all text-xs">{certificate.id}</p><p className="text-sm">{certificate.date} · horário de Brasília</p><img className="certificate-cover" src={sitePath(book.image)} alt={book.imageAlt}/><h3 className="mt-4 font-display text-2xl">{childName} — {book.title}</h3><p>{ageText} · {BOOK_PRICE}</p><p className="font-serif italic">{dedication.trim()||"Sem dedicatória"}</p><p className="mt-4 font-bold">Aguardando confirmação do proprietário</p><p>Após confirmação: Em produção mágica ✨</p><p className="text-sm">Prazo: {delivery}</p><p className="mt-3 text-xs">Este certificado registra a solicitação do pedido. Envie o código pelo WhatsApp para confirmação. Não é recibo de pagamento.</p></div><div className="mt-4 flex flex-wrap justify-center gap-2"><button type="button" className={outline} onClick={()=>void download()}><Download size={16}/>Baixar PDF</button><button type="button" className={outline} onClick={()=>{document.body.classList.add("printing-magic-certificate");try{window.print();}finally{document.body.classList.remove("printing-magic-certificate");}}}>Imprimir</button><a className={action} href={whatsapp()} target="_blank" rel="noreferrer"><MessageCircle size={18}/>Enviar código e pedido</a></div></div>}
  </section>;
}
