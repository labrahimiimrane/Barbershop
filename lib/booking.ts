import { BARBERS } from "@/lib/data/barbers";
import { BUSINESS } from "@/lib/data/business";
import { SERVICES } from "@/lib/data/services";
import type { OpeningHours } from "@/lib/data/types";
import { formatPrice } from "@/lib/format";

/** Client-only booking form state. Never stored. */
export interface BookingRequest {
  /** Service.id, or "" when nothing is selected. */
  serviceId: string;
  /** Barber.id, or NO_PREFERENCE. */
  barberId: string;
  /** ISO YYYY-MM-DD (native date input value). */
  date: string;
  /** HH:mm, or "". */
  time: string;
  customerName: string;
  phone: string;
}

export const NO_PREFERENCE = "";

const SLOT_MINUTES = 30;
const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

function parseLocalDate(date: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);
  if (!match) return null;
  return new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
}

function toMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

function toHhmm(minutes: number): string {
  return `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;
}

/** English weekday name for a local YYYY-MM-DD date, matching OpeningHours.day. */
export function weekdayName(date: string): string {
  const parsed = parseLocalDate(date);
  return parsed ? WEEKDAYS[parsed.getDay()] : "";
}

/** Local YYYY-MM-DD for the given moment. */
export function todayIso(now: Date): string {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

/**
 * 30-minute slot start times within the opening hours for `date`.
 * Returns [] for closed or unknown days. When `now` falls on `date`, slots at or before `now` are dropped.
 */
export function getTimeSlots(date: string, hours: OpeningHours[], now?: Date): string[] {
  const day = weekdayName(date);
  const entry = hours.find((h) => h.day === day);
  if (!entry || entry.closed) return [];

  const close = toMinutes(entry.close);
  const cutoff = now && todayIso(now) === date ? now.getHours() * 60 + now.getMinutes() : -1;
  const slots: string[] = [];
  for (let start = toMinutes(entry.open); start < close; start += SLOT_MINUTES) {
    if (start > cutoff) slots.push(toHhmm(start));
  }
  return slots;
}

/** Resolves ?service= and ?barber= to known ids; unknown values fall back to the defaults. */
export function resolveBookingParams(params: {
  service?: string | null;
  barber?: string | null;
}): { serviceId: string; barberId: string } {
  const serviceId = SERVICES.some((s) => s.id === params.service) ? (params.service as string) : "";
  const barberId = BARBERS.some((b) => b.id === params.barber) ? (params.barber as string) : NO_PREFERENCE;
  return { serviceId, barberId };
}

export type BookingField = "serviceId" | "barberId" | "date" | "time" | "customerName" | "phone";

/** One message per invalid field. An empty object means the request is valid. */
export type BookingErrors = Partial<Record<BookingField, string>>;

export const BOOKING_FIELD_ORDER: BookingField[] = ["serviceId", "barberId", "date", "time", "customerName", "phone"];

export const BOOKING_FIELD_LABELS: Record<BookingField, string> = {
  serviceId: "Service",
  barberId: "Barber",
  date: "Date",
  time: "Time",
  customerName: "Your name",
  phone: "Phone number",
};

/** Optional leading +, digits with spaces, dashes, dots, or brackets, and 7–15 digits in total. */
export function isValidPhone(value: string): boolean {
  const trimmed = value.trim();
  if (!/^\+?[\d\s\-.()]+$/.test(trimmed)) return false;
  const digits = trimmed.replace(/\D/g, "").length;
  return digits >= 7 && digits <= 15;
}

/** Validates a booking request against the shop's data and opening hours at `now`. */
export function validateBooking(request: BookingRequest, now: Date): BookingErrors {
  const errors: BookingErrors = {};

  if (!SERVICES.some((s) => s.id === request.serviceId)) {
    errors.serviceId = "Please choose a service.";
  }
  if (request.barberId !== NO_PREFERENCE && !BARBERS.some((b) => b.id === request.barberId)) {
    errors.barberId = "Please choose a barber or No preference.";
  }

  const day = weekdayName(request.date);
  const entry = BUSINESS.openingHours.find((h) => h.day === day);
  if (!day) {
    errors.date = "Please choose a date.";
  } else if (request.date < todayIso(now)) {
    errors.date = "Please choose today or a later date.";
  } else if (!entry || entry.closed) {
    errors.date = `We're closed on ${day}s. Please choose another day.`;
  } else {
    const slots = getTimeSlots(request.date, BUSINESS.openingHours, now);
    if (slots.length === 0) {
      errors.time = "No times left today. Please choose another day.";
    } else if (!request.time) {
      errors.time = "Please choose a time.";
    } else if (!slots.includes(request.time)) {
      errors.time = "That time is no longer available. Please choose another.";
    }
  }

  if (!request.customerName.trim()) {
    errors.customerName = "Please enter your name.";
  }
  if (!request.phone.trim()) {
    errors.phone = "Please enter your phone number.";
  } else if (!isValidPhone(request.phone)) {
    errors.phone = "Please enter a valid phone number, e.g. 07700 900123.";
  }

  return errors;
}

const BOOKING_DATE_FORMAT = new Intl.DateTimeFormat("en-GB", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
});

/** Human date for a local YYYY-MM-DD, e.g. "Friday, 27 November 2026". */
export function formatBookingDate(date: string): string {
  const parsed = parseLocalDate(date);
  return parsed ? BOOKING_DATE_FORMAT.format(parsed) : date;
}

/**
 * Pre-filled WhatsApp text for a booking request.
 * Only call with a request for which validateBooking() returned {}.
 */
export function buildBookingMessage(request: BookingRequest): string {
  const service = SERVICES.find((s) => s.id === request.serviceId);
  const barber = BARBERS.find((b) => b.id === request.barberId);
  const serviceLine = service
    ? `${service.name} (${formatPrice(service.price)}, ${service.durationMinutes} min)`
    : request.serviceId;

  return [
    `Hi ${BUSINESS.name}, I'd like to request an appointment.`,
    "",
    `Service: ${serviceLine}`,
    `Barber: ${barber ? barber.name : "No preference"}`,
    `Date: ${formatBookingDate(request.date)}`,
    `Time: ${request.time}`,
    `Name: ${request.customerName.trim()}`,
    `Phone: ${request.phone.trim()}`,
    "",
    "Please let me know if this time is available. Thank you!",
  ].join("\n");
}

/** Link to the booking form, optionally preselecting a service and/or barber. */
export function bookingHref(params: { service?: string; barber?: string } = {}): string {
  const query = new URLSearchParams();
  if (params.service) query.set("service", params.service);
  if (params.barber) query.set("barber", params.barber);
  const qs = query.toString();
  return qs ? `/book?${qs}` : "/book";
}
