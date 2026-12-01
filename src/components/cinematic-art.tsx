import { useState, type ImgHTMLAttributes } from "react";
type Props=ImgHTMLAttributes<HTMLImageElement> & {src:string;alt:string};
export function CinematicArt({src,alt,className="",...props}:Props){
  const [failed,setFailed]=useState("");
  if(failed===src)return <div role="img" aria-label={alt||"Arte cinematográfica em preparação"} className={"cinematic-pending "+className}><span aria-hidden="true">✦</span><small>Arte 3D em preparação</small></div>;
  return <img {...props} src={src} alt={alt} className={className} onError={()=>setFailed(src)}/>;
}
