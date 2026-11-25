import { BUSINESS } from "@/lib/data/business";
import type { Barber, Service } from "@/lib/data/types";

/** Builds a WhatsApp click-to-chat URL: https://wa.me/<digits>[?text=<encoded>]. */
export function buildWhatsAppUrl(number: string, message?: string): string {
  const digits = number.replace(/\D/g, "");
  const base = `https://wa.me/${digits}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/** WhatsApp message for booking one specific service. */
export function serviceBookingMessage(service: Service): string {
  return `Hi ${BUSINESS.name}, I'd like to book a ${service.name}.`;
}

/** WhatsApp message for booking with one specific barber. */
export function barberBookingMessage(barber: Barber): string {
  return `Hi ${BUSINESS.name}, I'd like to book an appointment with ${barber.name}.`;
}
