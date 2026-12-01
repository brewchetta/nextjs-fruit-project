import { cacheLife, cacheTag } from "next/cache";
import { createPublicClient } from "@/lib/supabase/public";
import type { Fruit, FruitUnit } from "@/types/fruit";

/** A row of the `fruits` table in Supabase (snake_case). */
export type FruitRow = {
  id: string;
  slug: string;
  name: string;
  description: string;
  origin: string;
  price_cents: number;
  unit: FruitUnit;
  in_stock: boolean;
  season: string | null;
};

export const FRUIT_COLUMNS =
  "id, slug, name, description, origin, price_cents, unit, in_stock, season";

export function toFruit(row: FruitRow): Fruit {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    description: row.description,
    origin: row.origin,
    priceCents: row.price_cents,
    unit: row.unit,
    inStock: row.in_stock,
    season: row.season ?? undefined,
  };
}

/**
 * Returns every fruit we sell, alphabetically by name.
 *
 * Cached and tagged "fruits": admin mutations should call `updateTag("fruits")`
 * so the storefront reflects changes immediately.
 */
export async function getFruits(): Promise<Fruit[]> {
  "use cache";
  cacheTag("fruits");
  cacheLife("hours");

  const supabase = createPublicClient();
  const { data, error } = await supabase
    .from("fruits")
    .select(FRUIT_COLUMNS)
    .order("name")
    .overrideTypes<FruitRow[], { merge: false }>();

  if (error) {
    throw new Error(`Failed to load fruits: ${error.message}`);
  }
  return data.map(toFruit);
}
