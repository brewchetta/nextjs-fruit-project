-- Seed data: the original mock fruits. Safe to re-run (skips existing slugs).
-- Run in the Supabase dashboard SQL Editor after 0001_create_fruits.sql.

insert into public.fruits (slug, name, description, origin, price_cents, unit, in_stock, season)
values
  ('dragon-fruit', 'Dragon Fruit',
   'Vivid magenta skin with mildly sweet, kiwi-like flesh speckled with tiny black seeds.',
   'Vietnam', 799, 'each', true, 'Summer – Fall'),
  ('rambutan', 'Rambutan',
   'Hairy red shell hiding a juicy, translucent white fruit with a floral grape-like flavor.',
   'Thailand', 1299, 'lb', true, 'Summer'),
  ('mangosteen', 'Mangosteen',
   'The ''queen of fruits'': soft, snow-white segments that are sweet, tangy, and fragrant.',
   'Indonesia', 1899, 'lb', true, 'Summer'),
  ('durian', 'Durian',
   'Famously pungent with a rich, custardy interior. Polarizing and unforgettable.',
   'Malaysia', 3499, 'each', false, 'Summer'),
  ('lychee', 'Lychee',
   'Rough pink-red rind around pearly, sweet flesh with notes of rose and pear.',
   'China', 1099, 'lb', true, 'Early Summer'),
  ('passion-fruit', 'Passion Fruit',
   'Wrinkled purple shell filled with aromatic, tart pulp and crunchy seeds.',
   'Brazil', 249, 'each', true, null),
  ('jackfruit', 'Jackfruit',
   'The largest tree-borne fruit. Ripe, it tastes like a blend of banana, pineapple, and mango.',
   'India', 2999, 'each', true, 'Spring – Summer'),
  ('starfruit', 'Starfruit',
   'Waxy yellow fruit that slices into perfect stars. Crisp, juicy, and gently tart.',
   'Philippines', 399, 'each', true, null),
  ('cherimoya', 'Cherimoya',
   'Creamy white flesh with a tropical custard flavor, often compared to ice cream.',
   'Peru', 1499, 'lb', false, 'Winter – Spring'),
  ('kiwano', 'Kiwano (Horned Melon)',
   'Spiky orange shell with lime-green, jelly-like pulp tasting of cucumber and banana.',
   'Kenya', 599, 'each', true, null)
on conflict (slug) do nothing;
