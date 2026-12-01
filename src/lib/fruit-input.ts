import type { FruitUnit } from "@/types/fruit";

/** Validated fruit fields, ready to be written to the database. */
export type FruitInput = {
  name: string;
  description: string;
  origin: string;
  priceCents: number;
  unit: FruitUnit;
  inStock: boolean;
  season: string | null;
};

export type FruitField =
  | "name"
  | "description"
  | "origin"
  | "price"
  | "unit"
  | "season";

/** Raw form values, kept as strings so the form can be re-filled after an error. */
export type FruitFormValues = {
  name: string;
  description: string;
  origin: string;
  price: string;
  unit: string;
  inStock: boolean;
  season: string;
};

/** State returned by the create/update Server Actions to `useActionState`. */
export type FruitFormState = {
  message?: string;
  errors?: Partial<Record<FruitField, string>>;
  values?: FruitFormValues;
};

export type ParseResult =
  | { ok: true; data: FruitInput }
  | { ok: false; errors: Partial<Record<FruitField, string>>; values: FruitFormValues };

const LIMITS = { name: 80, origin: 80, season: 80, description: 1000 } as const;
const MAX_PRICE_CENTS = 10_000_000; // $100,000.00
const UNITS: readonly FruitUnit[] = ["each", "lb"];

function text(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

/** "8.99" -> 899. Pure string math, so no floating-point rounding surprises. */
function dollarsToCents(input: string): number | null {
  const match = /^(\d{1,7})(?:\.(\d{1,2}))?$/.exec(input);
  if (!match) return null;
  const cents = Number(match[1]) * 100 + Number((match[2] ?? "").padEnd(2, "0"));
  return cents <= MAX_PRICE_CENTS ? cents : null;
}

export function parseFruitForm(formData: FormData): ParseResult {
  const values: FruitFormValues = {
    name: text(formData, "name"),
    description: text(formData, "description"),
    origin: text(formData, "origin"),
    price: text(formData, "price"),
    unit: text(formData, "unit"),
    inStock: formData.get("inStock") === "on",
    season: text(formData, "season"),
  };

  const errors: Partial<Record<FruitField, string>> = {};

  if (!values.name) errors.name = "Name is required.";
  else if (values.name.length > LIMITS.name)
    errors.name = `Name must be ${LIMITS.name} characters or fewer.`;

  if (!values.origin) errors.origin = "Origin is required.";
  else if (values.origin.length > LIMITS.origin)
    errors.origin = `Origin must be ${LIMITS.origin} characters or fewer.`;

  if (values.description.length > LIMITS.description)
    errors.description = `Description must be ${LIMITS.description} characters or fewer.`;

  if (values.season.length > LIMITS.season)
    errors.season = `Season must be ${LIMITS.season} characters or fewer.`;

  const priceCents = dollarsToCents(values.price);
  if (priceCents === null)
    errors.price = "Enter a price like 8.99 (max $100,000, two decimals).";

  if (!UNITS.includes(values.unit as FruitUnit))
    errors.unit = "Choose a unit.";

  if (Object.keys(errors).length > 0 || priceCents === null) {
    return { ok: false, errors, values };
  }

  return {
    ok: true,
    data: {
      name: values.name,
      description: values.description,
      origin: values.origin,
      priceCents,
      unit: values.unit as FruitUnit,
      inStock: values.inStock,
      season: values.season || null,
    },
  };
}

/**
 * "Dragon Fruit" -> "dragon-fruit". Always matches the database check
 * `^[a-z0-9]+(-[a-z0-9]+)*$`; falls back to "fruit" for names with no
 * latin letters or digits (e.g. Cyrillic-only).
 */
export function slugify(name: string): string {
  const slug = name
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return slug || "fruit";
}
