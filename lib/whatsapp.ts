import { BUSINESS } from "@/lib/data/business";

/** Builds a WhatsApp click-to-chat URL: https://wa.me/<digits>[?text=<encoded>]. */
export function buildWhatsAppUrl(number: string, message?: string): string {
  const digits = number.replace(/\D/g, "");
  const base = `https://wa.me/${digits}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/** The configured number for both display and wa.me, or the data-file pair when the env value is unusable. */
function resolveShopNumber(configured: string | undefined): { digits: string; display: string } {
  const value = (configured ?? "").trim();
  const digits = value.replace(/\D/g, "");
  if (digits.length < 7 || digits.length > 15) {
    return { digits: BUSINESS.whatsappNumber, display: BUSINESS.phone };
  }
  return { digits, display: value.startsWith("+") ? value : `+${value}` };
}

const SHOP_NUMBER = resolveShopNumber(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER);

/**
 * The shop's WhatsApp number (digits): NEXT_PUBLIC_WHATSAPP_NUMBER when it holds 7–15 digits,
 * otherwise the number in lib/data/business.ts. Inlined at build time.
 */
export const WHATSAPP_NUMBER = SHOP_NUMBER.digits;

/** The shop's phone as displayed and dialled, from the same source as WHATSAPP_NUMBER. */
export const SHOP_PHONE = SHOP_NUMBER.display;
