import { formatPrice } from "@/lib/format";
import type { Fruit } from "@/types/fruit";

export function FruitCard({ fruit }: { fruit: Fruit }) {
  return (
    <article>
      <h3>{fruit.name}</h3>
      <p>Origin: {fruit.origin}</p>
      {fruit.season && <p>Season: {fruit.season}</p>}
      <p>{fruit.description}</p>
      <p>
        {formatPrice(fruit.priceCents)} / {fruit.unit}
      </p>
      <p>{fruit.inStock ? "In stock" : "Out of stock"}</p>
    </article>
  );
}
