import type { Fruit } from "@/types/fruit";

// Mock data only. Do not import this file from components or pages —
// go through `src/lib/fruits.ts` so the data source can be swapped later.
export const fruits: Fruit[] = [
  {
    id: "1",
    slug: "dragon-fruit",
    name: "Dragon Fruit",
    description:
      "Vivid magenta skin with mildly sweet, kiwi-like flesh speckled with tiny black seeds.",
    origin: "Vietnam",
    priceCents: 799,
    unit: "each",
    inStock: true,
    season: "Summer – Fall",
  },
  {
    id: "2",
    slug: "rambutan",
    name: "Rambutan",
    description:
      "Hairy red shell hiding a juicy, translucent white fruit with a floral grape-like flavor.",
    origin: "Thailand",
    priceCents: 1299,
    unit: "lb",
    inStock: true,
    season: "Summer",
  },
  {
    id: "3",
    slug: "mangosteen",
    name: "Mangosteen",
    description:
      "The 'queen of fruits': soft, snow-white segments that are sweet, tangy, and fragrant.",
    origin: "Indonesia",
    priceCents: 1899,
    unit: "lb",
    inStock: true,
    season: "Summer",
  },
  {
    id: "4",
    slug: "durian",
    name: "Durian",
    description:
      "Famously pungent with a rich, custardy interior. Polarizing and unforgettable.",
    origin: "Malaysia",
    priceCents: 3499,
    unit: "each",
    inStock: false,
    season: "Summer",
  },
  {
    id: "5",
    slug: "lychee",
    name: "Lychee",
    description:
      "Rough pink-red rind around pearly, sweet flesh with notes of rose and pear.",
    origin: "China",
    priceCents: 1099,
    unit: "lb",
    inStock: true,
    season: "Early Summer",
  },
  {
    id: "6",
    slug: "passion-fruit",
    name: "Passion Fruit",
    description:
      "Wrinkled purple shell filled with aromatic, tart pulp and crunchy seeds.",
    origin: "Brazil",
    priceCents: 249,
    unit: "each",
    inStock: true,
  },
  {
    id: "7",
    slug: "jackfruit",
    name: "Jackfruit",
    description:
      "The largest tree-borne fruit. Ripe, it tastes like a blend of banana, pineapple, and mango.",
    origin: "India",
    priceCents: 2999,
    unit: "each",
    inStock: true,
    season: "Spring – Summer",
  },
  {
    id: "8",
    slug: "starfruit",
    name: "Starfruit",
    description:
      "Waxy yellow fruit that slices into perfect stars. Crisp, juicy, and gently tart.",
    origin: "Philippines",
    priceCents: 399,
    unit: "each",
    inStock: true,
  },
  {
    id: "9",
    slug: "cherimoya",
    name: "Cherimoya",
    description:
      "Creamy white flesh with a tropical custard flavor, often compared to ice cream.",
    origin: "Peru",
    priceCents: 1499,
    unit: "lb",
    inStock: false,
    season: "Winter – Spring",
  },
  {
    id: "10",
    slug: "kiwano",
    name: "Kiwano (Horned Melon)",
    description:
      "Spiky orange shell with lime-green, jelly-like pulp tasting of cucumber and banana.",
    origin: "Kenya",
    priceCents: 599,
    unit: "each",
    inStock: true,
  },
];
