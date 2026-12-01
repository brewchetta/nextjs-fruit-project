import { cache } from "react";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export type AdminStatus =
  | { isAdmin: true; userId: string; email: string | null }
  | { isAdmin: false };

/**
 * Who is making this request, and are they an admin?
 *
 * The session is validated with `getClaims()` (JWT-verified, never the raw
 * cookie) and admin-ness comes from the database via the `is_admin()` RPC,
 * the same function the RLS policies use. Deduplicated per request.
 */
export const getAdminStatus = cache(async (): Promise<AdminStatus> => {
  const supabase = await createClient();

  const { data } = await supabase.auth.getClaims();
  if (!data?.claims) return { isAdmin: false };

  const { data: isAdmin, error } = await supabase.rpc("is_admin");
  if (error || isAdmin !== true) return { isAdmin: false };

  return {
    isAdmin: true,
    userId: data.claims.sub,
    email: typeof data.claims.email === "string" ? data.claims.email : null,
  };
});

/**
 * Call at the top of every admin page and every admin Server Action.
 * Layout checks don't re-run on navigation and Server Actions are public POST
 * endpoints, so each one must verify for itself.
 */
export async function requireAdmin() {
  const status = await getAdminStatus();
  if (!status.isAdmin) redirect("/admin/login");
  return status;
}
