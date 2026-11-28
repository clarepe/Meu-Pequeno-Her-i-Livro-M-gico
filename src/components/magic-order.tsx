import { useEffect, useRef, useState } from "react";
import { BOOK_PRICE, type Book } from "@/data/books";
import { sitePath } from "@/lib/site-path";
import { createWhatsAppOrderUrl } from "@/lib/order";
import { BookOpen, ChevronLeft, ChevronRight, Sparkles, Copy, Download, MessageCircle, ShieldCheck } from "lucide-react";

const stories: Record<string, [string,string]> = {
  espaco: ["Uma noite, {nome} recebeu uma carta das estrelas. Um pequeno foguete aguardava no jardim, pronto para uma aventura além da Lua.", "Entre planetas luminosos, {nome} encontrou um robô perdido. Com coragem e carinho, os dois descobriram o caminho de casa."],
  dinossauros: ["{nome} encontrou um mapa dourado que levava a um vale escondido entre árvores gigantes.", "Um pequeno dinossauro precisava de ajuda. {nome} seguiu as pegadas e descobriu que a amizade era o maior tesouro do vale."],
  oceano: ["Uma concha encantada chamou {nome} para uma viagem ao reino azul, onde os corais brilhavam como joias.", "Ao lado de uma baleia gentil, {nome} ajudou uma tartaruga a reencontrar seus amigos."],
  castelo: ["Uma carta dourada convidou {nome} para visitar um castelo nas nuvens, por um caminho de flores e estrelas.", "No jardim encantado, {nome} ajudou um unicórnio perdido. A rainha celebrou sua gentileza com uma estrela dourada."],
};
type PreviewProps = {book:Book;childName:string;dedication:string};
const pixKey=(import.meta.env.VITE_PIX_KEY||"").trim();
const pixPayload=(import.meta.env.VITE_PIX_PAYLOAD||"").trim();
const pixQrEnabled=import.meta.env.VITE_PIX_QR_ENABLED==="true";
const delivery=(import.meta.env.VITE_ORDER_DELIVERY||"A combinar após confirmação do pagamento").trim();
const action="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 font-extrabold text-primary-foreground disabled:opacity-50";
const outline="inline-flex items-center justify-center gap-2 rounded-full border border-primary/40 px-4 py-3 font-bold text-primary disabled:opacity-40";

export function MagicPreview({book,childName,dedication}:PreviewProps){
  const [spread,setSpread]=useState(0);
  const [photo,setPhoto]=useState("");
  const [error,setError]=useState("");
  const [consent,setConsent]=useState(false);
  const photoRef=useRef("");
  useEffect(()=>()=>{if(photoRef.current)URL.revokeObjectURL(photoRef.current);},[]);
  const name=childName.trim()||"Seu pequeno";
  const narrative=stories[book.id]||stories.castelo;
  function clear(){if(photoRef.current)URL.revokeObjectURL(photoRef.current);photoRef.current="";setPhoto("");}
  function upload(file?:File){
    if(!file)return;
    if(!consent||!["image/png","image/jpeg","image/webp"].includes(file.type)||file.size>10485760){setError("Escolha uma foto PNG, JPEG ou WebP de até 10 MB com autorização.");return;}
    clear();photoRef.current=URL.createObjectURL(file);setPhoto(photoRef.current);setError("");
  }
  return <section className="magic-preview rounded-3xl border border-border bg-card p-4 sm:p-6">
    <div className="mb-4 text-center"><p className="text-xs font-bold uppercase tracking-widest text-primary">Uma história só sua</p><h3 className="font-display text-2xl font-bold text-secondary">Folheie o livro mágico</h3></div>
    <div className="magic-spread" key={book.id+"-"+spread}>
      {spread===0?<><div className="magic-leaf magic-cover"><img src={sitePath(book.image)} alt={book.imageAlt}/><div className="magic-cover-title"><small>Meu Pequeno Herói</small><h3>{name}</h3><p>{book.coverSuffix}</p></div></div><div className="magic-leaf magic-paper"><div className="magic-ornament">✦ ❦ ✦</div><p className="text-xs uppercase tracking-widest">Para</p><h3 className="font-display text-2xl">{name}</h3><p className="font-serif italic">{dedication.trim()||"Que a sua imaginação encontre novos mundos e infinitas aventuras."}</p><div className="magic-ornament">✧</div><small>1 · Folha de rosto</small></div></>:<><div className="magic-leaf magic-paper"><img className="magic-scene" src={sitePath(book.previewImage)} alt={book.imageAlt}/><p className="font-serif">{narrative[0].replaceAll("{nome}",name)}</p><small>2 · A aventura começa</small></div><div className="magic-leaf magic-paper"><div className="magic-portrait" style={{backgroundImage:"url("+sitePath(book.image)+")"}}>{photo&&<img src={photo} alt="Foto de pré-visualização"/>}<span>✦</span></div><p className="font-serif">{narrative[1].replaceAll("{nome}",name)}</p><small>3 · Um encontro especial</small></div></>}
    </div>
    <div className="mt-4 flex items-center justify-between gap-2"><button type="button" className={outline} disabled={spread===0} onClick={()=>setSpread(0)} aria-label="Página anterior"><ChevronLeft size={18}/>Anterior</button><span className="text-xs text-muted-foreground">{spread+1}/2</span><button type="button" className={outline} disabled={spread===1} onClick={()=>setSpread(1)}>Folhear<ChevronRight size={18}/></button></div>
    <label className="mt-5 flex items-start gap-2 text-sm"><input type="checkbox" checked={consent} onChange={e=>{setConsent(e.target.checked);if(!e.target.checked)clear();}}/> Sou responsável ou tenho autorização para usar a foto nesta prévia local.</label>
    <label className="mt-3 block text-sm font-bold text-secondary">Foto opcional da prévia<input disabled={!consent} className="mt-2 block w-full text-xs" type="file" accept="image/png,image/jpeg,image/webp" onChange={e=>{upload(e.target.files?.[0]);e.target.value="";setSpread(1);}}/></label>
    {photo&&<button type="button" className="mt-2 text-sm underline" onClick={clear}>Remover foto</button>}{error&&<p role="alert" className="text-sm text-destructive">{error}</p>}
    <p className="mt-3 text-xs text-muted-foreground">A foto fica apenas neste navegador, não é enviada ao site. A moldura é uma amostra; o personagem final será ilustrado durante a produção.</p>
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
    try{const {jsPDF}=await import("jspdf");const pdf=new jsPDF();pdf.setFillColor(255,249,238);pdf.rect(0,0,210,297,"F");pdf.setDrawColor(185,145,72);pdf.rect(10,10,190,277);pdf.setTextColor(84,49,111);pdf.setFont("times","bold");pdf.setFontSize(25);pdf.text("Certificado de Pedido Mágico",105,30,{align:"center"});pdf.setFont("helvetica","normal");pdf.setFontSize(11);const lines=["Meu Pequeno Herói — Livro Mágico","Código: "+certificate.id,"Data: "+certificate.date,"Nome: "+childName,"Idade: "+ageText,"História: "+book.title,"Dedicatória: "+(dedication.trim()||"Sem dedicatória"),"Valor: "+BOOK_PRICE,"Forma: "+(certificate.method==="pix"?"PIX":"Atendimento"),"Status: aguardando confirmação do proprietário","Após confirmação: em produção mágica","Prazo: "+delivery,"Este certificado não comprova pagamento."];let y=48;for(const line of lines){const wrapped=pdf.splitTextToSize(line,164);pdf.text(wrapped,23,y);y+=wrapped.length*6+4;}pdf.save(certificate.id+".pdf");}catch{setNotice("Não foi possível baixar. Use a opção imprimir.");}
  }
  return <section className="magic-checkout mx-auto max-w-5xl rounded-3xl border border-border bg-card p-5 sm:p-8">
    <button type="button" className="mb-5 text-sm font-bold text-primary underline" onClick={onBack}>← Voltar à personalização</button>
    <div className="grid gap-6 md:grid-cols-2">
      <div><p className="text-xs font-bold uppercase tracking-widest text-primary">Seu pedido mágico</p><h2 className="font-display text-3xl font-bold text-secondary">{book.title}</h2><div className="relative mt-4 max-w-64 overflow-hidden rounded-2xl"><img src={sitePath(book.image)} alt={book.imageAlt}/><div className="absolute inset-x-0 bottom-0 bg-secondary/90 p-3 text-center text-secondary-foreground font-display text-xl">{childName}</div></div><dl className="mt-4 space-y-2 text-sm"><div><dt className="font-bold">Nome e idade</dt><dd>{childName} · {ageText}</dd></div><div><dt className="font-bold">Dedicatória</dt><dd>{dedication.trim()||"Sem dedicatória"}</dd></div></dl><p className="mt-4 font-display text-3xl font-bold text-primary">{BOOK_PRICE}</p></div>
      <div className="space-y-4"><h3 className="font-display text-2xl font-bold text-secondary">Como deseja finalizar?</h3><label className="flex gap-2 rounded-xl border p-4"><input type="radio" checked={method==="pix"} disabled={!!certificate} onChange={()=>setMethod("pix")}/> PIX instantâneo</label><label className="flex gap-2 rounded-xl border p-4"><input type="radio" checked={method==="atendimento"} disabled={!!certificate} onChange={()=>setMethod("atendimento")}/> Atendimento pelo WhatsApp</label>
      {method==="pix"&&<div className="space-y-3 rounded-2xl bg-muted p-4"><ShieldCheck className="text-primary"/>{pixKey||pixPayload?<><p className="text-sm">Confira o destinatário e pague exatamente {BOOK_PRICE} pelo aplicativo do seu banco.</p>{pixKey&&<><input readOnly value={pixKey} className="w-full rounded-lg border bg-background p-2 text-sm"/><button type="button" className={outline} onClick={()=>void copy(pixKey)}><Copy size={16}/>Copiar Chave PIX</button></>}{pixPayload&&<>{pixQrEnabled&&<figure className="mx-auto w-fit rounded-xl bg-white p-3 text-center"><img src={sitePath("/images/pix-payment.svg")} width={224} height={224} alt="QR Code PIX do pedido"/><figcaption className="mt-2 text-xs text-slate-700">Escaneie no aplicativo do banco e confira o destinatário e R$ 29,90.</figcaption></figure>}<textarea readOnly value={pixPayload} className="w-full rounded-lg border bg-background p-2 text-xs"/><button type="button" className={outline} onClick={()=>void copy(pixPayload)}>Copiar PIX copia e cola</button></>}<p className="text-xs">O código precisa ser conferido no banco. Nenhuma confirmação automática é realizada.</p></>:<p className="text-sm">Solicite a chave PIX oficial pelo WhatsApp. Ainda não há chave configurada nesta página.</p>}<label className="block text-sm font-bold">Comprovante (opcional, apenas local)<input disabled={!!certificate} type="file" accept="image/png,image/jpeg,image/webp,application/pdf" className="mt-2 block w-full text-xs" onChange={e=>{const f=e.target.files?.[0];if(f&&(!["image/png","image/jpeg","image/webp","application/pdf"].includes(f.type)||f.size>10485760)){setProof(null);setNotice("Arquivo inválido ou maior que 10 MB.");}else setProof(f||null);e.target.value="";}}/></label>{proof&&<div className="space-y-2"><p className="text-xs">Selecionado: {proof.name}. Anexe o arquivo manualmente no WhatsApp.</p><button type="button" className={outline} onClick={async()=>{try{if(!navigator.canShare?.({files:[proof]})){setNotice("Abra o WhatsApp e anexe o arquivo manualmente.");return;}await navigator.share({files:[proof],title:"Comprovante do pedido"});}catch{setNotice("Você pode anexar o comprovante diretamente no WhatsApp.");}}}>Compartilhar arquivo do comprovante</button></div>}</div>}
      {!certificate&&<button type="button" className={action+" w-full"} onClick={confirm}><Sparkles size={18}/>Gerar certificado do pedido</button>}<a className={outline+" w-full"} href={whatsapp()} target="_blank" rel="noreferrer"><MessageCircle size={18}/>Montar pedido no WhatsApp</a>{notice&&<p role="status" className="text-sm">{notice}</p>}</div>
    </div>
    {certificate&&<div className="mt-8"><div ref={certRef} id="magic-certificate" className="magic-certificate"><div className="magic-ornament">✦ ❦ ✦</div><BookOpen className="mx-auto text-primary"/><h2 className="font-display text-3xl font-bold text-secondary">Certificado de Pedido Mágico</h2><p className="break-all text-xs">{certificate.id}</p><p className="text-sm">{certificate.date} · horário de Brasília</p><h3 className="mt-4 font-display text-2xl">{childName} — {book.title}</h3><p>{ageText} · {BOOK_PRICE}</p><p className="font-serif italic">{dedication.trim()||"Sem dedicatória"}</p><p className="mt-4 font-bold">Aguardando confirmação do proprietário</p><p>Após confirmação: Em produção mágica ✨</p><p className="text-sm">Prazo: {delivery}</p><p className="mt-3 text-xs">Este certificado registra a solicitação do pedido. Envie o código pelo WhatsApp para confirmação. Não é recibo de pagamento.</p></div><div className="mt-4 flex flex-wrap justify-center gap-2"><button type="button" className={outline} onClick={()=>void download()}><Download size={16}/>Baixar PDF</button><button type="button" className={outline} onClick={()=>{document.body.classList.add("printing-magic-certificate");try{window.print();}finally{document.body.classList.remove("printing-magic-certificate");}}}>Imprimir</button><a className={action} href={whatsapp()} target="_blank" rel="noreferrer"><MessageCircle size={18}/>Enviar código e pedido</a></div></div>}
  </section>;
}
