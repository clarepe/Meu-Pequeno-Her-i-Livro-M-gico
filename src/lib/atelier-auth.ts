import type { User } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";
export function isAtelierOwner(user: User | null | undefined): boolean {
  return !!user && user.app_metadata?.atelier_owner === true;
}
export async function verifyAtelierOwner() {
  const { data, error } = await supabase.auth.getUser();
  if (error || !isAtelierOwner(data.user)) return null;
  return data.user;
}
