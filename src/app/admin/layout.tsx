import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { AdminBar } from "@/components/admin/AdminBar";

export const metadata: Metadata = {
  title: "Admin — Exotic Fruit Co.",
  robots: { index: false, follow: false },
};

/**
 * Static chrome only. Anything that reads the session (cookies) or the
 * database must sit inside a <Suspense> boundary, as `cacheComponents`
 * requires. A boundary here wouldn't cover client navigations between admin
 * pages (the layout stays mounted), so each page declares its own. This layout
 * does NOT guard anything: each page and Server Action calls `requireAdmin()`.
 */
export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return (
    <>
      <header className="border-b-4 border-soot bg-soot text-ash">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-8 gap-y-2 px-4 py-3 sm:px-8">
          <p className="font-display text-xl tracking-widest uppercase">
            Exotic Fruit Co.
            <span className="ml-3 text-sm">/ Admin · Администрация</span>
          </p>
          <nav aria-label="Admin" className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm tracking-widest uppercase">
            <Link href="/" className="underline underline-offset-4 hover:no-underline">
              View storefront
            </Link>
            <Suspense fallback={null}>
              <AdminBar />
            </Suspense>
          </nav>
        </div>
      </header>
      <div aria-hidden="true" className="hazard-tape h-6 border-b-4 border-soot" />

      <main className="mx-auto max-w-7xl px-4 py-10 pb-16 sm:px-8">
        {children}
      </main>
    </>
  );
}
