import { formatPrice } from "@/lib/format";
import type { Fruit } from "@/types/fruit";

export function FruitCard({ fruit }: { fruit: Fruit }) {
  // ids are UUIDs now; show a short catalogue code instead of the full id.
  const itemNumber = fruit.id.slice(0, 8).toUpperCase();

  return (
    <article className="group relative flex h-full flex-col gap-5 p-6 hover:bg-soot hover:text-ash">
      <div className="flex items-start justify-between gap-4">
        <p className="font-bold tracking-widest">№ {itemNumber}</p>
        <p
          className={
            "border-2 border-current px-2 py-1 text-xs font-bold uppercase tracking-widest " +
            (fruit.inStock
              ? "bg-soot text-ash group-hover:bg-ash group-hover:text-soot"
              : "border-brick bg-brick text-ash")
          }
        >
          {fruit.inStock ? "In stock" : "Out of stock"}
        </p>
      </div>

      <h3 className="font-display text-3xl uppercase leading-none tracking-tight wrap-break-word sm:text-4xl">
        {fruit.name}
      </h3>

      <dl className="border-y-2 border-current py-3 text-sm uppercase tracking-wider">
        <div className="flex justify-between gap-4">
          <dt className="font-bold">Origin</dt>
          <dd>{fruit.origin}</dd>
        </div>
        {fruit.season && (
          <div className="flex justify-between gap-4">
            <dt className="font-bold">Season</dt>
            <dd className="text-right">{fruit.season}</dd>
          </div>
        )}
      </dl>

      <p className="flex-1 leading-relaxed">{fruit.description}</p>

      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
        <p className="font-display text-4xl uppercase">
          <span className={fruit.inStock ? "" : "line-through decoration-4"}>
            {formatPrice(fruit.priceCents)}
          </span>{" "}
          <span className="font-mono text-base font-bold tracking-widest">
            / {fruit.unit}
          </span>
        </p>

        {!fruit.inStock && (
          <p
            aria-hidden="true"
            className="-rotate-6 border-4 border-brick px-2 py-0.5 font-display text-3xl text-brick uppercase group-hover:border-ash group-hover:text-ash"
          >
            Нет
          </p>
        )}
      </div>
    </article>
  );
}
