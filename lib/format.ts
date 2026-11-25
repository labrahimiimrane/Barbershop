import type { OpeningHours } from "@/lib/data/types";

const PRICE_FORMAT = new Intl.NumberFormat("en", { style: "currency", currency: "EUR" });

export function formatPrice(price: number): string {
  return PRICE_FORMAT.format(price);
}

export function formatHours(entry: OpeningHours): string {
  return entry.closed ? "Closed" : `${entry.open} – ${entry.close}`;
}
