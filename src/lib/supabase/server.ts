import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { connection } from "next/server";

/**
 * Supabase client for Server Components, Server Actions and Route Handlers.
 * Runs as the current visitor (anon, or the logged-in user once auth exists),
 * so Row Level Security decides what it may read or write.
 */
export async function createClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) {
    throw new Error(
      "Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY. " +
        "Copy .env.example to .env.local and fill them in.",
    );
  }

  // Supabase's auth client calls Date.now() (token-expiry checks in getClaims,
  // etc.). Under `cacheComponents` Next flags that as an unstable value if it
  // runs during a prerender, which can happen once cookies() resolves (e.g.
  // runtime prefetch). connection() stops prerendering here, so everything
  // below only ever runs at real request time.
  await connection();
  const cookieStore = await cookies();

  return createServerClient(url, key, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) =>
            cookieStore.set(name, value, options),
          );
        } catch {
          // Called from a Server Component, where cookies are read-only.
          // Safe to ignore once a proxy refreshes sessions (Phase B).
        }
      },
    },
  });
}
