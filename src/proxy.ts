import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

/**
 * Runs before every /admin request (see `config.matcher`).
 *
 * 1. Refreshes the Supabase session cookie, which Server Components can't do.
 * 2. Optimistically bounces visitors with no session to the login page.
 *
 * This is NOT the authorization boundary: it only checks that a valid session
 * exists, not that the user is an admin. Real checks live in `requireAdmin()`
 * (src/lib/auth.ts), which every admin page and Server Action calls, and in
 * the Row Level Security policies on the database.
 */
export async function proxy(request: NextRequest) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) {
    throw new Error(
      "Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY.",
    );
  }

  let response = NextResponse.next({ request });

  const supabase = createServerClient(url, key, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet, headers) {
        cookiesToSet.forEach(({ name, value }) =>
          request.cookies.set(name, value),
        );
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) =>
          response.cookies.set(name, value, options),
        );
        Object.entries(headers).forEach(([name, value]) =>
          response.headers.set(name, value),
        );
      },
    },
  });

  // Validates the JWT (and refreshes it if expired). Don't trust getSession().
  const { data } = await supabase.auth.getClaims();

  const isLoginPage = request.nextUrl.pathname === "/admin/login";
  if (!data?.claims && !isLoginPage) {
    const redirect = NextResponse.redirect(new URL("/admin/login", request.url));
    // Carry over any cookies the refresh attempt set (e.g. clearing a dead session).
    response.cookies.getAll().forEach((cookie) => redirect.cookies.set(cookie));
    return redirect;
  }

  return response;
}

export const config = {
  matcher: ["/admin", "/admin/:path*"],
};
