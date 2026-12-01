import Link from "next/link";
import { Suspense } from "react";
import { buttonClass } from "@/components/admin/controls";
import { DeleteFruitButton } from "@/components/admin/DeleteFruitButton";
import { PanelFallback } from "@/components/admin/PanelFallback";
import { getAllFruitsAdmin } from "@/lib/admin-fruits";
import { requireAdmin } from "@/lib/auth";
import { formatPrice } from "@/lib/format";

// The heading is static; everything that needs the session or the database
// streams in under its own <Suspense> (the layout's boundary can't cover
// client navigations between admin pages).
export default function AdminHome() {
  return (
    <section aria-labelledby="admin-heading">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <h1
          id="admin-heading"
          className="font-display text-4xl tracking-tight uppercase sm:text-5xl"
        >
          Inventory
          <span className="ml-3 text-2xl">/ Учёт</span>
        </h1>
        <Link href="/admin/new" className={buttonClass}>
          Add fruit
        </Link>
      </div>

      <Suspense fallback={<PanelFallback />}>
        <FruitTable />
      </Suspense>
    </section>
  );
}

async function FruitTable() {
  await requireAdmin();
  const fruits = await getAllFruitsAdmin();

  if (fruits.length === 0) {
    return (
      <p className="border-4 border-soot p-6 font-display text-3xl uppercase">
        Склад пуст. Nothing on record.
      </p>
    );
  }

  return (
    <div className="overflow-x-auto border-4 border-soot">
      <table className="w-full min-w-176 border-collapse text-left text-sm uppercase tracking-wider">
        <caption className="sr-only">All fruit on record</caption>
        <thead className="bg-soot text-ash">
          <tr>
            <th scope="col" className="p-3">Name</th>
            <th scope="col" className="p-3">Origin</th>
            <th scope="col" className="p-3">Price</th>
            <th scope="col" className="p-3">Stock</th>
            <th scope="col" className="p-3">Actions</th>
          </tr>
        </thead>
        <tbody>
          {fruits.map((fruit) => (
            <tr key={fruit.id} className="border-t-4 border-soot align-middle">
              <th scope="row" className="p-3 font-display text-lg font-normal">
                {fruit.name}
              </th>
              <td className="p-3">{fruit.origin}</td>
              <td className="p-3 font-bold">
                {formatPrice(fruit.priceCents)} / {fruit.unit}
              </td>
              <td className="p-3">
                <span
                  className={
                    "inline-block border-2 px-2 py-1 text-xs font-bold tracking-widest " +
                    (fruit.inStock
                      ? "border-soot bg-soot text-ash"
                      : "border-brick bg-brick text-ash")
                  }
                >
                  {fruit.inStock ? "In stock" : "Out of stock"}
                </span>
              </td>
              <td className="p-3">
                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    href={`/admin/${fruit.id}/edit`}
                    className="inline-block border-4 border-soot px-3 py-1 font-display text-sm tracking-widest uppercase hover:bg-soot hover:text-ash focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-brick"
                    aria-label={`Edit ${fruit.name}`}
                  >
                    Edit
                  </Link>
                  <DeleteFruitButton id={fruit.id} name={fruit.name} />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
