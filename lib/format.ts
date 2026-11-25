const PRICE_FORMAT = new Intl.NumberFormat("en", { style: "currency", currency: "EUR" });

export function formatPrice(price: number): string {
  return PRICE_FORMAT.format(price);
}
