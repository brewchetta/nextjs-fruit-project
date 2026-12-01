const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

/** Formats an integer number of cents as a USD string, e.g. 899 -> "$8.99". */
export function formatPrice(cents: number): string {
  return usd.format(cents / 100);
}
