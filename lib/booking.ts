import { BARBERS } from "@/lib/data/barbers";
import { SERVICES } from "@/lib/data/services";
import type { OpeningHours } from "@/lib/data/types";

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
