import { FruitCard } from "@/components/FruitCard";
import type { Fruit } from "@/types/fruit";

export function FruitList({ fruits }: { fruits: Fruit[] }) {
  if (fruits.length === 0) {
    return <p>No fruit available right now. Please check back soon.</p>;
  }

  return (
    <ul>
      {fruits.map((fruit) => (
        <li key={fruit.id}>
          <FruitCard fruit={fruit} />
        </li>
      ))}
    </ul>
  );
}
