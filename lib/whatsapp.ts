/** Builds a WhatsApp click-to-chat URL: https://wa.me/<digits>[?text=<encoded>]. */
export function buildWhatsAppUrl(number: string, message?: string): string {
  const digits = number.replace(/\D/g, "");
  const base = `https://wa.me/${digits}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
