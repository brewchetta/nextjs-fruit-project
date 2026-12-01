import { FruitList } from "@/components/FruitList";
import { getFruits } from "@/lib/fruits";

export default async function Home() {
  const fruits = await getFruits();

  return (
    <>
      <header>
        <p>Exotic Fruit Co.</p>
      </header>
      <main>
        <h1>Exotic Fruit, Delivered</h1>
        <p>Rare and remarkable fruit from around the world.</p>
        <section aria-labelledby="fruit-heading">
          <h2 id="fruit-heading">Our Fruit</h2>
          <FruitList fruits={fruits} />
        </section>
      </main>
      <footer>
        <p>&copy; Exotic Fruit Co.</p>
      </footer>
    </>
  );
}
