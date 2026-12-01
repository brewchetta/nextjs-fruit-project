import { FruitCard } from "@/components/FruitCard";
import type { Fruit } from "@/types/fruit";

export function FruitList({ fruits }: { fruits: Fruit[] }) {
  if (fruits.length === 0) {
    return (
      <p className="border-4 border-soot p-6 font-display text-3xl uppercase">
        No fruit available. Do not ask again.
      </p>
    );
  }

  // Panels share ruled borders: top/left on the grid, right/bottom on each cell.
  return (
    <ul className="grid grid-cols-1 border-t-4 border-l-4 border-soot sm:grid-cols-2 lg:grid-cols-3">
      {fruits.map((fruit) => (
        <li key={fruit.id} className="border-r-4 border-b-4 border-soot">
          <FruitCard fruit={fruit} />
        </li>
      ))}
    </ul>
  );
}
