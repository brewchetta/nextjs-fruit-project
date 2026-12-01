import { logoutAction } from "@/app/admin/actions";
import { getAdminStatus } from "@/lib/auth";

/** Signed-in identity + logout. Renders nothing for logged-out visitors. */
export async function AdminBar() {
  const status = await getAdminStatus();
  if (!status.isAdmin) return null;

  return (
    <form action={logoutAction} className="flex items-center gap-4">
      {status.email && <span className="normal-case tracking-wider">{status.email}</span>}
      <button
        type="submit"
        className="border-2 border-ash px-3 py-1 font-bold tracking-widest uppercase hover:bg-ash hover:text-soot focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-hazard"
      >
        Logout
      </button>
    </form>
  );
}
