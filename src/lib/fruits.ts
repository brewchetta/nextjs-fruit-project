import { fruits } from "@/data/fruits";
import type { Fruit } from "@/types/fruit";

/**
 * Returns every fruit we sell.
 *
 * Currently backed by mock data. When a database is chosen, replace the body
 * of this function — the signature (and every caller) stays the same.
 */
export async function getFruits(): Promise<Fruit[]> {
  return fruits;
}
