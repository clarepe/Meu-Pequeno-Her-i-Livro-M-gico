import { sitePath } from "@/lib/site-path";
import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { supabase } from "@/integrations/supabase/client";
import { isAtelierOwner, verifyAtelierOwner } from "@/lib/atelier-auth";
export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: "Acesso privado | Meu Pequeno Sonhador" }, { name: "robots", content: "noindex,nofollow" }] }),
  component: Login,
});
export function Login() {
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState("");
  useEffect(()=>{let active=true;void verifyAtelierOwner().then(user=>{if(active&&user)window.location.replace(sitePath("/atelie"));}).catch(()=>{});return()=>{active=false;};},[]);
  async function submit(e:FormEvent<HTMLFormElement>){
    e.preventDefault();if(busy)return;setBusy(true);setError("");
    try{
      const {data,error:authError}=await supabase.auth.signInWithPassword({email:email.trim(),password});
      if(authError||!isAtelierOwner(data.user)){if(data.session)await supabase.auth.signOut();throw new Error("Acesso não autorizado. Confira suas credenciais.");}
      if(!await verifyAtelierOwner()){await supabase.auth.signOut();throw new Error("Acesso não autorizado.");}
      window.location.replace(sitePath("/atelie"));
    }catch(e){setError(e instanceof Error?e.message:"Não foi possível entrar.");}finally{setPassword("");setBusy(false);}
  }
  return <main className="grid min-h-screen place-items-center bg-background p-5"><section className="w-full max-w-md rounded-3xl border border-border bg-card p-8 shadow-lg"><p className="text-sm font-bold uppercase tracking-widest text-primary">Meu Pequeno Sonhador</p><h1 className="mt-3 font-display text-3xl font-bold text-secondary">Ateliê privado</h1><p className="mt-2 text-sm text-muted-foreground">Acesso exclusivo do proprietário.</p><form className="mt-6 space-y-4" onSubmit={submit}><label className="block text-sm font-bold">E-mail<input type="email" autoComplete="username" required value={email} onChange={e=>setEmail(e.target.value)} className="mt-2 w-full rounded-xl border border-input bg-background p-3"/></label><label className="block text-sm font-bold">Senha<input type="password" autoComplete="current-password" required value={password} onChange={e=>setPassword(e.target.value)} className="mt-2 w-full rounded-xl border border-input bg-background p-3"/></label><button disabled={busy} className="w-full rounded-xl bg-primary p-3 font-bold text-primary-foreground disabled:opacity-50">{busy?"Entrando…":"Entrar"}</button>{error&&<p role="alert" className="text-sm text-destructive">{error}</p>}</form><a href={sitePath("/")} className="mt-6 block text-center text-sm text-primary">Voltar à loja</a></section></main>;
}
