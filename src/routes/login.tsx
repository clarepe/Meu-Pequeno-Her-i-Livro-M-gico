import { sitePath } from "@/lib/site-path";
import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { supabase, isSupabaseConfigured } from "@/integrations/supabase/client";
import { isAtelierOwner, verifyAtelierOwner, startLocalDemo, endLocalDemo } from "@/lib/atelier-auth";
export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: "Acesso privado | Meu Pequeno Sonhador" }, { name: "robots", content: "noindex,nofollow" }] }),
  component: Login,
});
export function Login() {
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState("");
  useEffect(()=>{if(!isSupabaseConfigured)return;let active=true;void verifyAtelierOwner().then(user=>{if(active&&user)window.location.replace(sitePath("/atelie"));}).catch(()=>{});return()=>{active=false;};},[]);
  async function submit(e:FormEvent<HTMLFormElement>){
    e.preventDefault();if(busy||!isSupabaseConfigured)return;setBusy(true);setError("");
    try{
      const {data,error:authError}=await supabase.auth.signInWithPassword({email:email.trim(),password});
      if(authError||!isAtelierOwner(data.user)){if(data.session)await supabase.auth.signOut();throw new Error("Acesso não autorizado. Confira suas credenciais.");}
      if(!await verifyAtelierOwner()){await supabase.auth.signOut();throw new Error("Acesso não autorizado.");}
      window.location.replace(sitePath("/atelie"));
    }catch(e){setError(e instanceof Error?e.message:"Não foi possível entrar.");}finally{setPassword("");setBusy(false);}
  }
  return <main className="grid min-h-screen place-items-center bg-background p-5"><section className="w-full max-w-md rounded-3xl border border-border bg-card p-8 shadow-lg"><p className="text-sm font-bold uppercase tracking-widest text-primary">Meu Pequeno Sonhador</p><h1 className="mt-3 font-display text-3xl font-bold text-secondary">Ateliê privado</h1><p className="mt-2 text-sm text-muted-foreground">Acesso exclusivo do proprietário.</p>{!isSupabaseConfigured&&<p role="status" className="mt-4 rounded-xl border border-border bg-muted p-4 text-sm">O acesso privado ainda precisa da chave pública do Supabase configurada no GitHub. A loja continua disponível.</p>}<form className="mt-6 space-y-4" onSubmit={submit}><label className="block text-sm font-bold">E-mail<input type="email" autoComplete="username" required value={email} onChange={e=>setEmail(e.target.value)} className="mt-2 w-full rounded-xl border border-input bg-background p-3"/></label><label className="block text-sm font-bold">Senha<input type="password" autoComplete="current-password" required value={password} onChange={e=>setPassword(e.target.value)} className="mt-2 w-full rounded-xl border border-input bg-background p-3"/></label><button disabled={busy||!isSupabaseConfigured} className="w-full rounded-xl bg-primary p-3 font-bold text-primary-foreground disabled:opacity-50">{busy?"Entrando…":"Entrar"}</button>{error&&<p role="alert" className="text-sm text-destructive">{error}</p>}</form><div className="mt-5 rounded-xl border border-border p-4"><p className="text-sm">Experimente o editor com dados fictícios, sem conta e sem acesso ao servidor.</p><button type="button" className="mt-3 w-full rounded-xl border border-primary p-3 font-bold text-primary" onClick={()=>{startLocalDemo();window.location.assign(sitePath("/atelie")+"?demo=1");}}>Abrir demonstração local</button></div><a href={sitePath("/")} className="mt-6 block text-center text-sm text-primary">Voltar à loja</a></section></main>;
}
