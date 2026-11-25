import { BUSINESS } from "@/lib/data/business";

/** Builds a WhatsApp click-to-chat URL: https://wa.me/<digits>[?text=<encoded>]. */
export function buildWhatsAppUrl(number: string, message?: string): string {
  const digits = number.replace(/\D/g, "");
  const base = `https://wa.me/${digits}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

function resolveWhatsAppNumber(configured: string | undefined): string {
  const digits = (configured ?? "").replace(/\D/g, "");
  return digits.length >= 7 && digits.length <= 15 ? digits : BUSINESS.whatsappNumber;
}

/**
 * The shop's WhatsApp number: NEXT_PUBLIC_WHATSAPP_NUMBER when it holds 7–15 digits,
 * otherwise the number in lib/data/business.ts. Inlined at build time.
 */
export const WHATSAPP_NUMBER = resolveWhatsAppNumber(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER);
