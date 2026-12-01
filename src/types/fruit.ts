export type FruitUnit = "each" | "lb";

export type Fruit = {
  id: string;
  slug: string;
  name: string;
  description: string;
  origin: string;
  /** Price in integer cents (e.g. 899 = $8.99). */
  priceCents: number;
  unit: FruitUnit;
  inStock: boolean;
  season?: string;
};
