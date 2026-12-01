import { FruitList } from "@/components/FruitList";
import { getFruits } from "@/lib/fruits";

export default async function Home() {
  const fruits = await getFruits();
  const available = fruits.filter((fruit) => fruit.inStock).length;

  return (
    <>
      <header className="border-b-4 border-soot bg-soot text-ash">
        <div className="mx-auto flex max-w-7xl flex-wrap items-baseline justify-between gap-x-8 gap-y-1 px-4 py-3 sm:px-8">
          <p className="font-display text-xl tracking-widest uppercase">
            Exotic Fruit Co.
          </p>
          <p className="text-sm tracking-widest uppercase">
            Склад № 7 / Warehouse No. 7
          </p>
        </div>
      </header>
      <div aria-hidden="true" className="hazard-tape h-6 border-b-4 border-soot" />

      <main className="mx-auto max-w-7xl px-4 pb-16 sm:px-8">
        <div className="border-b-4 border-soot py-12 sm:py-20">
          <h1 className="font-display text-[clamp(3.25rem,13vw,11rem)] leading-[0.85] tracking-tighter uppercase">
            Fruit.
            <br />
            Allocated.
          </h1>
          <div className="mt-10 max-w-2xl space-y-2 border-l-8 border-soot pl-5 text-lg font-medium uppercase">
            <p>Imported goods. Limited quantity. Queue at counter 3.</p>
            <p>Не больше двух в одни руки.</p>
            <p>Limit two per person.</p>
          </div>
        </div>

        <section aria-labelledby="fruit-heading" className="pt-12">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <h2
              id="fruit-heading"
              className="font-display text-4xl tracking-tight uppercase sm:text-5xl"
            >
              Inventory
              <span className="ml-3 text-2xl">
                / Ассортимент
              </span>
            </h2>
            <p className="bg-soot px-3 py-1 text-sm font-bold tracking-widest text-ash uppercase">
              {fruits.length} items · {available} available
            </p>
          </div>
          <FruitList fruits={fruits} />
        </section>
      </main>

      <div aria-hidden="true" className="hazard-tape h-6 border-y-4 border-soot" />
      <footer className="bg-soot text-ash">
        <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-x-8 gap-y-2 px-4 py-6 text-sm tracking-widest uppercase sm:px-8">
          <p>&copy; Exotic Fruit Co. No refunds.</p>
          <p>Все права защищены. Жалобы не принимаются.</p>
        </div>
      </footer>
    </>
  );
}
