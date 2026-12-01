import { Suspense } from "react";
import { createFruitAction } from "@/app/admin/actions";
import { FruitForm } from "@/components/admin/FruitForm";
import { PanelFallback } from "@/components/admin/PanelFallback";
import { requireAdmin } from "@/lib/auth";

export default function NewFruitPage() {
  return (
    <section aria-labelledby="new-heading">
      <h1
        id="new-heading"
        className="mb-8 font-display text-4xl tracking-tight uppercase sm:text-5xl"
      >
        Add fruit
        <span className="ml-3 text-2xl">/ Новая позиция</span>
      </h1>
      <Suspense fallback={<PanelFallback />}>
        <NewFruitForm />
      </Suspense>
    </section>
  );
}

async function NewFruitForm() {
  await requireAdmin();
  return <FruitForm action={createFruitAction} submitLabel="Add to inventory" />;
}
