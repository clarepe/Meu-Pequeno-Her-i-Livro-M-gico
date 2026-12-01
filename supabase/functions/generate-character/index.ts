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
async function generateReal(body:GenerationRequest, references:ImageReference[]) {
  const isCharacter=body.mode==="character";
  const quality=Deno.env.get("AI_IMAGE_QUALITY")||"high";
  const fields={model:MODEL,prompt:["Original premium cinematic animated feature-film storybook art: expressive stylized 3D character design, polished family-animation studio craftsmanship, rich physically inspired materials and emotionally clear visual storytelling.", "Mandatory visual style: premium original 3D family animation storybook, consistent with a cinematic cover. Ultra-cute expressive child, sparkling eyes, rich tactile materials, magical golden particles and refined color palette; never 2D vector art.","Art direction: volumetric golden-hour key light with soft rim lighting, global illumination, ambient occlusion, subtle subsurface skin scattering, fine sculpted hair strands, woven costume textures, nuanced color grading and expressive eyes. Use an 85mm cinematic portrait-lens aesthetic with soft bokeh when appropriate; preserve readable action and environment in wider shots. Adapt motivated lighting to underwater, night and interior settings rather than forcing daylight. No generic clip art, geometric placeholders, flat rendering, pasted faces, photo cutouts, collages or stiff poses.","Preserve the approved reference character’s facial proportions, skin tone, hair, outfit and recognizable silhouette throughout the book. Child-appropriate, no text, logos or watermark.",isCharacter?"Character reference sheet as one full-body figure, feet and hands visible, natural age-appropriate proportions and friendly expression, costume seams and material detail, clean transparent background, no props blocking face, no photographic cutout.":"Create a complete cinematic frame of the specified action, not a generic portrait. Integrate the approved character naturally into shared perspective, scale, contact shadows, reflections and light direction; hands and gaze interact with objects and companions. Layer foreground, midground and background, use expressive composition and generous print-safe margins. Maintain the exact approved identity and costume continuity across pages. No pasted photo or collage.",body.prompt].join("\n"),size:isCharacter?"1024x1024":"1536x1024",background:isCharacter?"transparent":"opaque",quality:["low","medium","high"].includes(quality)?quality:"high",output_format:"png"};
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
  if(req.method==="GET")return json(req,{success:true,available:!IS_MOCK,mode:IS_MOCK?"unavailable":"live",supports:["character","scene"],requiresCostApproval:!IS_MOCK});
  if(req.method!=="POST")return json(req,{success:false,error:"Método não permitido."},405);
  if(!IS_MOCK && !(await authorized(req.headers.get("x-generation-token")||"")))return json(req,{success:false,error:"Geração real não autorizada."},403);
  let body:GenerationRequest;
  try{body=await readBody(req);}catch{return json(req,{success:false,error:"JSON inválido ou muito grande."},400);}
  if(!body||!["character","scene"].includes(body.mode)||typeof body.prompt!=="string"||!body.prompt.trim()||body.prompt.length>6000||(body.style!==undefined&&(typeof body.style!=="string"||body.style.length>200)))return json(req,{success:false,error:"Parâmetros inválidos."},400);
  if(body.mode==="scene"&&!body.character)return json(req,{success:false,error:"Gere e aprove um personagem antes da cena."},400);
  if(!IS_MOCK&&body.approvedCost!==true)return json(req,{success:false,error:"Aprovação de custo necessária para geração real."},402);
  let references:ImageReference[]=[];
  try{const photo=parseImage(body.photo),character=parseImage(body.character);if(photo)references.push(photo);if(character)references.push(character);}catch{return json(req,{success:false,error:"Referência inválida. Use PNG, JPEG ou WebP de até 2 MB."},400);}
  if(IS_MOCK)return json(req,{success:false,error:"Geração 3D real ainda não configurada. Use a demonstração local para testar o fluxo, sem gerar arte final."},503);
  try{
    const image=await generateReal(body,references);
    return json(req,{success:true,generationId:crypto.randomUUID(),mode:"live",image,mimeType:"image/png",charged:true,requiresRasterization:false});
  }catch(error){return json(req,{success:false,error:error instanceof Error?error.message:"Erro interno ao gerar imagem."},502);}
});
