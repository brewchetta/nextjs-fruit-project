import { redirect } from "next/navigation";
import { Suspense } from "react";
import { LoginForm } from "@/components/admin/LoginForm";
import { PanelFallback } from "@/components/admin/PanelFallback";
import { getAdminStatus } from "@/lib/auth";

export default function LoginPage() {
  return (
    <section aria-labelledby="login-heading" className="max-w-md">
      <h1
        id="login-heading"
        className="mb-2 font-display text-4xl tracking-tight uppercase sm:text-5xl"
      >
        Вход
        <span className="ml-3 text-2xl">/ Admin access</span>
      </h1>
      <p className="mb-8 border-l-8 border-soot pl-5 text-sm font-medium tracking-wider uppercase">
        Authorised personnel only. Посторонним вход воспрещён.
      </p>
      <Suspense fallback={<PanelFallback />}>
        <LoginGate />
      </Suspense>
    </section>
  );
}

/** Already-signed-in admins skip the form. */
async function LoginGate() {
  const status = await getAdminStatus();
  if (status.isAdmin) redirect("/admin");
  return <LoginForm />;
}
