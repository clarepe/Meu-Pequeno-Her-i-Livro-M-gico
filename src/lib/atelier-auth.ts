import type { User } from "@supabase/supabase-js";
import { getConfiguredSupabase } from "@/integrations/supabase/client";
export function isAtelierOwner(user: User | null | undefined): boolean {
  return !!user && user.app_metadata?.atelier_owner === true;
}
export async function verifyAtelierOwner() {
  const client = getConfiguredSupabase();
  if (!client) return null;
  const { data, error } = await client.auth.getUser();
  if (error || !isAtelierOwner(data.user)) return null;
  return data.user;
}

const DEMO_KEY = "sonhador_demo_v1";
// This is a UI preference, NOT an authentication session.
export function startLocalDemo() { try { sessionStorage.setItem(DEMO_KEY,"1"); } catch {} }
export function isLocalDemo() { try { return sessionStorage.getItem(DEMO_KEY)==="1"; } catch { return false; } }
export function endLocalDemo() { try { sessionStorage.removeItem(DEMO_KEY); } catch {} }
