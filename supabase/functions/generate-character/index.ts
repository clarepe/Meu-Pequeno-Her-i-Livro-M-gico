type GenerationRequest = {
  mode: "character" | "scene";
  prompt: string;
  photo?: string;
  character?: string;
  style?: string;
  approvedCost?: boolean;
};
type ImageReference = { bytes: Uint8Array; mime: string; extension: string };
const KEY = Deno.env.get("AI_IMAGE_API_KEY") || "";
const IS_MOCK = !KEY || Deno.env.get("AI_IMAGE_LIVE_ENABLED") !== "true";
const TOKEN = Deno.env.get("AI_IMAGE_ACCESS_TOKEN") || "";
const MODEL = Deno.env.get("AI_IMAGE_MODEL") || "gpt-image-1";
const origins = (Deno.env.get("AI_IMAGE_ALLOWED_ORIGINS") || "http://localhost:3000,http://localhost:5173,https://meu-pequeno-heroi-avaliacao.vercel.app,https://meu-pequeno-heroi-livro-magico.lovable.app,https://clarepe.github.io").split(",").map(x=>x.trim());
const enc = new TextEncoder();
function headers(req: Request) {
  const h = new Headers({"Cache-Control":"no-store","Vary":"Origin","Access-Control-Allow-Headers":"authorization, apikey, x-client-info, content-type, x-generation-token","Access-Control-Allow-Methods":"GET, POST, OPTIONS","X-Content-Type-Options":"nosniff"});
  const origin = req.headers.get("Origin");
  if (origin && origins.includes(origin)) h.set("Access-Control-Allow-Origin",origin);
  return h;
}
function json(req: Request, body: unknown, status=200) {
  const h=headers(req); h.set("Content-Type","application/json");
  return new Response(JSON.stringify(body),{status,headers:h});
}
function parseImage(value: unknown): ImageReference | null {
  if (value === undefined || value === "") return null;
  if (typeof value !== "string" || value.length > 2800000) throw new Error("Imagem inválida ou maior que 2 MB.");
  const m = /^data:image\/(png|jpeg|webp);base64,([A-Za-z0-9+/=]+)$/.exec(value);
  if (!m) throw new Error("Use PNG, JPEG ou WebP em Base64.");
  const bytes=Uint8Array.from(atob(m[2]),x=>x.charCodeAt(0));
  const png=bytes.length>=8 && [137,80,78,71,13,10,26,10].every((x,i)=>bytes[i]===x);
  const jpeg=bytes.length>=3 && bytes[0]===255 && bytes[1]===216 && bytes[2]===255;
  const webp=bytes.length>=12 && String.fromCharCode(...bytes.slice(0,4))==="RIFF" && String.fromCharCode(...bytes.slice(8,12))==="WEBP";
  if(bytes.length>2097152 || !(m[1]==="png"?png:m[1]==="jpeg"?jpeg:webp)) throw new Error("Conteúdo de imagem inválido.");
  return {bytes,mime:"image/"+m[1],extension:m[1]==="jpeg"?"jpg":m[1]};
}
function base64(s:string) {
  const bytes=enc.encode(s); let binary="";
  for(let i=0;i<bytes.length;i+=8192) binary+=String.fromCharCode(...bytes.subarray(i,i+8192));
  return btoa(binary);
}
async function authorized(value:string) {
  if(!TOKEN || !value) return false;
  const a=new Uint8Array(await crypto.subtle.digest("SHA-256",enc.encode(value)));
  const b=new Uint8Array(await crypto.subtle.digest("SHA-256",enc.encode(TOKEN)));
  let d=0; for(let i=0;i<a.length;i++) d|=a[i]^b[i]; return d===0;
}
async function readBody(req:Request) {
  if(!req.body) throw new Error("Sem conteúdo.");
  const r=req.body.getReader(), decoder=new TextDecoder(); let n=0,s="";
  try { while(true){const {done,value}=await r.read();if(done)break;n+=value.byteLength;if(n>6291456){await r.cancel();throw new Error("Limite de 6 MB.");}s+=decoder.decode(value,{stream:true});}return JSON.parse(s+decoder.decode()); } finally {r.releaseLock();}
}
function generateMock(body:GenerationRequest) {
  const portrait=body.photo ? '<image href="'+body.photo+'" x="-85" y="-85" width="170" height="170" preserveAspectRatio="xMidYMid slice" clip-path="url(#face)"/>' : '<circle r="84" fill="#e9b78f"/><circle cx="-29" cy="-7" r="10" fill="#3e2b43"/><circle cx="29" cy="-7" r="10" fill="#3e2b43"/><path d="M-24 30 Q0 55 24 30" fill="none" stroke="#9f5260" stroke-width="6"/>';
  const hero='<path d="M-65 55 L-120 220 Q0 265 120 220 L65 55Z" fill="#7650b5" stroke="#f2cc76" stroke-width="7"/><path d="M-60 100 L-112 162 M60 100 L112 162" stroke="#e9b78f" stroke-width="27" stroke-linecap="round"/><path d="M-30 220 V250 M30 220 V250" stroke="#533873" stroke-width="24" stroke-linecap="round"/>'+portrait+'<path d="M-62 -80 L-72 -140 L-25 -112 L0 -160 L25 -112 L72 -140 L62 -80Z" fill="#f1c960" stroke="#fff1b6" stroke-width="5"/>';
  const stars=Array.from({length:40},(_,i)=>'<circle cx="'+((i*137+40)%1200)+'" cy="'+((i*83+20)%450)+'" r="'+(2+i%4)+'" fill="#fff3b6"/>').join("");
  const castle='<g transform="translate(810 360)"><rect x="-175" y="-90" width="350" height="280" rx="12" fill="#f7d8ed"/>'+[-175,-60,60,175].map(x=>'<g transform="translate('+x+' 0)"><rect x="-34" y="-170" width="68" height="360" fill="#ddbaec" rx="8"/><path d="M-48 -170 L0 -280 L48 -170Z" fill="#9860b8"/><rect x="-12" y="-110" width="24" height="48" fill="#fff1b2" rx="12"/></g>').join("")+'<path d="M-45 190 V90 Q0 25 45 90 V190Z" fill="#8757a7"/></g>';
  const flowers=Array.from({length:30},(_,i)=>'<g transform="translate('+((i*113)%1200)+' '+(660+(i*37)%220)+')"><path d="M0 30 V0" stroke="#418a5d" stroke-width="5"/><circle r="12" fill="'+["#ed98c8","#fff0ad","#c0a0e6"][i%3]+'"/><circle r="5" fill="#efb85f"/></g>').join("");
  const sceneHero=body.character?'<image href="'+body.character+'" x="120" y="360" width="520" height="510" preserveAspectRatio="xMidYMid meet"/>':'<g transform="translate(370 520) scale(1.15)">'+hero+'</g>';
  const scene='<rect width="1200" height="900" fill="url(#sky)"/>'+stars+'<g fill="#fff7fd"><ellipse cx="120" cy="180" rx="170" ry="58"/><ellipse cx="960" cy="130" rx="190" ry="65"/></g>'+castle+'<path d="M0 630 Q250 455 600 620 T1200 560 V900 H0Z" fill="#94c7ae"/><path d="M460 900 Q280 760 770 560 L830 560 Q550 790 710 900Z" fill="#f4dcc9"/>'+flowers+sceneHero;
  const svg='<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="900" viewBox="0 0 1200 900"><defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#7760b7"/><stop offset="1" stop-color="#f7d1e8"/></linearGradient><clipPath id="face"><circle r="84"/></clipPath></defs>'+(body.mode==="character"?'<g transform="translate(600 390) scale(1.65)">'+hero+'</g>':scene)+'<rect x="20" y="20" width="260" height="42" rx="10" fill="#432b65"/><text x="150" y="47" font-size="18" font-family="sans-serif" text-anchor="middle" fill="white">AMOSTRA — SIMULAÇÃO</text></svg>';
  return "data:image/svg+xml;base64,"+base64(svg);
}
async function generateReal(body:GenerationRequest, references:ImageReference[]) {
  const isCharacter=body.mode==="character";
  const quality=Deno.env.get("AI_IMAGE_QUALITY")||"medium";
  const fields={model:MODEL,prompt:["Original premium cinematic animated feature-film storybook art: expressive stylized 3D character design, polished family-animation studio craftsmanship, rich physically inspired materials and emotionally clear visual storytelling.", "Style: "+(body.style||"cinematic 3D"),"Art direction: volumetric golden-hour key light with soft rim lighting, global illumination, ambient occlusion, subtle subsurface skin scattering, fine sculpted hair strands, woven costume textures, nuanced color grading and expressive eyes. Use an 85mm cinematic portrait-lens aesthetic with soft bokeh when appropriate; preserve readable action and environment in wider shots. Adapt motivated lighting to underwater, night and interior settings rather than forcing daylight. No generic clip art, geometric placeholders, flat rendering, pasted faces, photo cutouts, collages or stiff poses.","Preserve the approved reference character’s facial proportions, skin tone, hair, outfit and recognizable silhouette throughout the book. Child-appropriate, no text, logos or watermark.",isCharacter?"Character reference sheet as one full-body figure, feet and hands visible, natural age-appropriate proportions and friendly expression, costume seams and material detail, clean transparent background, no props blocking face, no photographic cutout.":"Create a complete cinematic frame of the specified action, not a generic portrait. Integrate the approved character naturally into shared perspective, scale, contact shadows, reflections and light direction; hands and gaze interact with objects and companions. Layer foreground, midground and background, use expressive composition and generous print-safe margins. Maintain the exact approved identity and costume continuity across pages. No pasted photo or collage.",body.prompt].join("\n"),size:isCharacter?"1024x1024":"1536x1024",background:isCharacter?"transparent":"opaque",quality:["low","medium","high"].includes(quality)?quality:"medium",output_format:"png"};
  let response:Response;
  if(references.length){
    const form=new FormData();for(const [k,v] of Object.entries(fields))form.append(k,v);form.append("n","1");
    references.forEach((r,i)=>form.append("image[]",new Blob([new Uint8Array(r.bytes)],{type:r.mime}),"reference-"+i+"."+r.extension));
    response=await fetch("https://api.openai.com/v1/images/edits",{method:"POST",headers:{Authorization:"Bearer "+KEY},body:form,signal:AbortSignal.timeout(120000)});
  }else{
    response=await fetch("https://api.openai.com/v1/images/generations",{method:"POST",headers:{Authorization:"Bearer "+KEY,"Content-Type":"application/json"},body:JSON.stringify({...fields,n:1}),signal:AbortSignal.timeout(120000)});
  }
  if(!response.ok)throw new Error("Provedor retornou HTTP "+response.status+".");
  const data=await response.json(), image=data?.data?.[0]?.b64_json;
  if(typeof image!=="string"||!/^[A-Za-z0-9+/=]+$/.test(image))throw new Error("Imagem não retornada.");
  return "data:image/png;base64,"+image;
}
async function verifyOwner(req:Request):Promise<number>{
  const authorization=req.headers.get("Authorization")||"";
  if(!/^Bearer [A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/.test(authorization))return 401;
  const url=Deno.env.get("SUPABASE_URL");
  const key=Deno.env.get("SUPABASE_ANON_KEY")||Deno.env.get("SUPABASE_PUBLISHABLE_KEY");
  if(!url||!key)return 503;
  try{
    const result=await fetch(url.replace(/\/+$/,"")+"/auth/v1/user",{headers:{Authorization:authorization,apikey:key},signal:AbortSignal.timeout(10000)});
    if(result.status===401||result.status===403)return 401;
    if(!result.ok)return 503;
    const user=await result.json();
    return user?.id&&user?.app_metadata?.atelier_owner===true?200:403;
  }catch{return 503;}
}
Deno.serve(async(req:Request)=>{
  const origin=req.headers.get("Origin");
  if(origin&&!origins.includes(origin))return json(req,{success:false,error:"Origem não autorizada."},403);
  if(req.method==="OPTIONS")return new Response(null,{status:204,headers:headers(req)});
  const authStatus=await verifyOwner(req);
  if(authStatus!==200)return json(req,{success:false,error:authStatus===401?"Sessão inválida.":authStatus===403?"Acesso exclusivo do proprietário.":"Serviço de autenticação indisponível."},authStatus);
  if(req.method==="GET")return json(req,{success:true,available:true,mode:IS_MOCK?"mock":"live",supports:["character","scene"],requiresCostApproval:!IS_MOCK});
  if(req.method!=="POST")return json(req,{success:false,error:"Método não permitido."},405);
  if(!IS_MOCK && !(await authorized(req.headers.get("x-generation-token")||"")))return json(req,{success:false,error:"Geração real não autorizada."},403);
  let body:GenerationRequest;
  try{body=await readBody(req);}catch{return json(req,{success:false,error:"JSON inválido ou muito grande."},400);}
  if(!body||!["character","scene"].includes(body.mode)||typeof body.prompt!=="string"||!body.prompt.trim()||body.prompt.length>6000||(body.style!==undefined&&(typeof body.style!=="string"||body.style.length>200)))return json(req,{success:false,error:"Parâmetros inválidos."},400);
  if(body.mode==="scene"&&!body.character)return json(req,{success:false,error:"Gere e aprove um personagem antes da cena."},400);
  if(!IS_MOCK&&body.approvedCost!==true)return json(req,{success:false,error:"Aprovação de custo necessária para geração real."},402);
  let references:ImageReference[]=[];
  try{const photo=parseImage(body.photo),character=parseImage(body.character);if(photo)references.push(photo);if(character)references.push(character);}catch{return json(req,{success:false,error:"Referência inválida. Use PNG, JPEG ou WebP de até 2 MB."},400);}
  try{
    const image=IS_MOCK?generateMock(body):await generateReal(body,references);
    return json(req,{success:true,generationId:crypto.randomUUID(),mode:IS_MOCK?"mock":"live",image,mimeType:IS_MOCK?"image/svg+xml":"image/png",charged:!IS_MOCK,requiresRasterization:IS_MOCK});
  }catch(error){return json(req,{success:false,error:error instanceof Error?error.message:"Erro interno ao gerar imagem."},502);}
});
