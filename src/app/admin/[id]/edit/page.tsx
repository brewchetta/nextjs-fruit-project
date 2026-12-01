import { notFound } from "next/navigation";
import { Suspense } from "react";
import { updateFruitAction } from "@/app/admin/actions";
import { FruitForm } from "@/components/admin/FruitForm";
import { PanelFallback } from "@/components/admin/PanelFallback";
import { getFruitById } from "@/lib/admin-fruits";
import { requireAdmin } from "@/lib/auth";

export default function EditFruitPage({
  params,
}: PageProps<"/admin/[id]/edit">) {
  return (
    <section aria-labelledby="edit-heading">
      <h1
        id="edit-heading"
        className="mb-8 font-display text-4xl tracking-tight uppercase sm:text-5xl"
      >
        Edit fruit
        <span className="ml-3 text-2xl">/ Правка</span>
      </h1>
      <Suspense fallback={<PanelFallback />}>
        <EditFruit params={params} />
      </Suspense>
    </section>
  );
}

async function EditFruit({
  params,
}: {
  params: PageProps<"/admin/[id]/edit">["params"];
}) {
  await requireAdmin();

  const { id } = await params;
  const fruit = await getFruitById(id);
  if (!fruit) notFound();

  return (
    <>
      <p className="mb-8 text-sm font-bold tracking-widest uppercase">
        {fruit.name} · /{fruit.slug}
      </p>
      <FruitForm
        action={updateFruitAction.bind(null, fruit.id)}
        fruit={fruit}
        submitLabel="Save changes"
      />
    </>
  );
}
