import { FRUIT_COLUMNS, toFruit, type FruitRow } from "@/lib/fruits";
import { slugify, type FruitInput } from "@/lib/fruit-input";
import { createClient } from "@/lib/supabase/server";
import type { Fruit } from "@/types/fruit";

/**
 * Admin-side fruit access. Unlike `getFruits()` these reads are uncached and
 * the client carries the logged-in user's session, so Row Level Security (not
 * this file) decides who may write. Callers must still run `requireAdmin()`
 * first, and mutating Server Actions must call `updateTag("fruits")` after.
 */

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const UNIQUE_VIOLATION = "23505";
const MAX_SLUG_ATTEMPTS = 20;

function toRow(input: FruitInput) {
  return {
    name: input.name,
    description: input.description,
    origin: input.origin,
    price_cents: input.priceCents,
    unit: input.unit,
    in_stock: input.inStock,
    season: input.season,
  };
}

export async function getAllFruitsAdmin(): Promise<Fruit[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("fruits")
    .select(FRUIT_COLUMNS)
    .order("name")
    .overrideTypes<FruitRow[], { merge: false }>();

  if (error) throw new Error(`Failed to load fruits: ${error.message}`);
  return data.map(toFruit);
}

/** Returns null when the id is malformed or no such fruit exists. */
export async function getFruitById(id: string): Promise<Fruit | null> {
  if (!UUID.test(id)) return null;

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("fruits")
    .select(FRUIT_COLUMNS)
    .eq("id", id)
    .maybeSingle()
    .overrideTypes<FruitRow, { merge: false }>();

  if (error) throw new Error(`Failed to load fruit: ${error.message}`);
  return data ? toFruit(data) : null;
}

/**
 * Inserts a fruit, deriving its slug from the name. If the slug is taken it
 * tries "-2", "-3", ... Returns the new fruit's id.
 */
export async function insertFruit(input: FruitInput): Promise<string> {
  const supabase = await createClient();
  const base = slugify(input.name);

  for (let attempt = 1; attempt <= MAX_SLUG_ATTEMPTS; attempt++) {
    const slug = attempt === 1 ? base : `${base}-${attempt}`;
    const { data, error } = await supabase
      .from("fruits")
      .insert({ ...toRow(input), slug })
      .select("id")
      .single();

    if (!error) return data.id as string;
    if (error.code !== UNIQUE_VIOLATION) {
      throw new Error(`Failed to add fruit: ${error.message}`);
    }
  }
  throw new Error("Could not find a free slug for this name.");
}

/** Updates a fruit. The slug is deliberately left alone so URLs stay stable. */
export async function updateFruit(id: string, input: FruitInput): Promise<void> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("fruits")
    .update(toRow(input))
    .eq("id", id)
    .select("id");

  if (error) throw new Error(`Failed to update fruit: ${error.message}`);
  // RLS hides rows from non-admins instead of erroring, so check we hit one.
  if (data.length === 0) throw new Error("Fruit not found or not permitted.");
}

export async function removeFruit(id: string): Promise<void> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("fruits")
    .delete()
    .eq("id", id)
    .select("id");

  if (error) throw new Error(`Failed to delete fruit: ${error.message}`);
  if (data.length === 0) throw new Error("Fruit not found or not permitted.");
}
