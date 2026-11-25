import type { OpeningHours } from "@/lib/data/types";

const PRICE_FORMAT = new Intl.NumberFormat("en", { style: "currency", currency: "EUR" });

export function formatPrice(price: number): string {
  return PRICE_FORMAT.format(price);
}

export function formatHours(entry: OpeningHours): string {
  return entry.closed ? "Closed" : `${entry.open} – ${entry.close}`;
}

/** Whole-star rating in 1–5, or null when missing or out of range (renders no stars). */
export function normalizeRating(rating?: number): number | null {
  if (rating === undefined || !Number.isFinite(rating)) return null;
  const rounded = Math.round(rating);
  return rounded >= 1 && rounded <= 5 ? rounded : null;
}

/** tel: link for a display phone number, e.g. "+44 7700 900123" -> "tel:+447700900123". */
export function phoneHref(phone: string): string {
  return `tel:+${phone.replace(/\D/g, "")}`;
}

/** Display name for a social platform id, e.g. "instagram" -> "Instagram". */
export function formatPlatformName(platform: string): string {
  return platform.charAt(0).toUpperCase() + platform.slice(1);
}
