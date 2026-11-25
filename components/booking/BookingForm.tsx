"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import { MessageCircle } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  BOOKING_FIELD_ORDER,
  buildBookingMessage,
  getTimeSlots,
  NO_PREFERENCE,
  resolveBookingParams,
  todayIso,
  validateBooking,
  weekdayName,
  type BookingErrors,
  type BookingField,
  type BookingRequest,
} from "@/lib/booking";
import { BARBERS } from "@/lib/data/barbers";
import { BUSINESS } from "@/lib/data/business";
import { SERVICES } from "@/lib/data/services";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";
import { buildWhatsAppUrl, WHATSAPP_NUMBER } from "@/lib/whatsapp";
import { ErrorSummary } from "./ErrorSummary";
import { CONTROL_CLASS, describedBy, Field, SelectControl } from "./Field";

/** DOM ids of the controls; kept stable because labels already reference them. */
const ELEMENT_IDS: Record<BookingField, string> = {
  serviceId: "service",
  barberId: "barber",
  date: "date",
  time: "time",
  customerName: "customerName",
  phone: "phone",
};

export function BookingForm() {
  const searchParams = useSearchParams();
  const [request, setRequest] = useState<BookingRequest>(() => ({
    ...resolveBookingParams({ service: searchParams.get("service"), barber: searchParams.get("barber") }),
    date: "",
    time: "",
    customerName: "",
    phone: "",
  }));
  // Current time is only known in the browser; kept out of the prerender.
  const [now, setNow] = useState<Date | null>(null);
  const [showErrors, setShowErrors] = useState(false);
  /** wa.me URL of the last sent request; null until a valid submit. */
  const [sentUrl, setSentUrl] = useState<string | null>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- read the client clock once after mount
    setNow(new Date());
  }, []);

  const slots = useMemo(
    () => (request.date ? getTimeSlots(request.date, BUSINESS.openingHours, now ?? undefined) : []),
    [request.date, now],
  );

  // Derived, never stored, so messages clear as soon as a field becomes valid.
  const errors: BookingErrors = showErrors ? validateBooking(request, now ?? new Date()) : {};

  function update<K extends keyof BookingRequest>(key: K, value: BookingRequest[K]) {
    setSentUrl(null);
    setRequest((current) => ({ ...current, [key]: value }));
  }

  function handleDateChange(date: string) {
    const nextSlots = date ? getTimeSlots(date, BUSINESS.openingHours, now ?? undefined) : [];
    setSentUrl(null);
    setRequest((current) => ({
      ...current,
      date,
      time: nextSlots.includes(current.time) ? current.time : "",
    }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const submitTime = new Date();
    setNow(submitTime);
    const found = validateBooking(request, submitTime);
    const firstInvalid = BOOKING_FIELD_ORDER.find((field) => found[field]);
    if (firstInvalid) {
      setShowErrors(true);
      setSentUrl(null);
      document.getElementById(ELEMENT_IDS[firstInvalid])?.focus();
      return;
    }
    const url = buildWhatsAppUrl(WHATSAPP_NUMBER, buildBookingMessage(request));
    // Synchronous in the submit handler so popup blockers treat it as user-initiated.
    // With noopener the return value is always null, so the fallback link is always shown.
    window.open(url, "_blank", "noopener,noreferrer");
    setSentUrl(url);
  }

  /** Shared aria wiring for a control. */
  function aria(field: BookingField, hasHelper = false) {
    const id = ELEMENT_IDS[field];
    return {
      "aria-invalid": errors[field] ? true : undefined,
      "aria-describedby": describedBy(id, Boolean(errors[field]), hasHelper),
    };
  }

  let timeHelper = "Times are in 30-minute slots within our opening hours.";
  let timePlaceholder = "Select a time";
  if (!request.date) {
    timePlaceholder = "Choose a date first";
  } else if (slots.length === 0) {
    const isToday = now !== null && todayIso(now) === request.date;
    const entry = BUSINESS.openingHours.find((h) => h.day === weekdayName(request.date));
    timeHelper =
      isToday && entry && !entry.closed
        ? "No times left today. Please choose another day."
        : `We're closed on ${weekdayName(request.date)}s. Please choose another day.`;
    timePlaceholder = "No times available";
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className="flex flex-col gap-6 rounded-xl bg-card p-6 ring-1 ring-foreground/10 sm:p-8"
    >
      <Field id="service" label="Service" error={errors.serviceId}>
        <SelectControl
          id="service"
          name="service"
          required
          value={request.serviceId}
          onChange={(e) => update("serviceId", e.target.value)}
          {...aria("serviceId")}
        >
          <option value="">Select a service</option>
          {SERVICES.map((service) => (
            <option key={service.id} value={service.id}>
              {service.name} · {formatPrice(service.price)} · {service.durationMinutes} min
            </option>
          ))}
        </SelectControl>
      </Field>

      <Field id="barber" label="Barber" error={errors.barberId}>
        <SelectControl id="barber" name="barber" value={request.barberId} onChange={(e) => update("barberId", e.target.value)} {...aria("barberId")}>
          <option value={NO_PREFERENCE}>No preference</option>
          {BARBERS.map((barber) => (
            <option key={barber.id} value={barber.id}>
              {barber.name}
            </option>
          ))}
        </SelectControl>
      </Field>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="date" label="Date" error={errors.date}>
          <input
            id="date"
            name="date"
            type="date"
            required
            min={now ? todayIso(now) : undefined}
            value={request.date}
            onChange={(e) => handleDateChange(e.target.value)}
            className={CONTROL_CLASS}
            {...aria("date")}
          />
        </Field>

        <Field id="time" label="Time" helper={timeHelper} error={errors.time}>
          <SelectControl
            id="time"
            name="time"
            required
            disabled={!request.date}
            value={request.time}
            onChange={(e) => update("time", e.target.value)}
            {...aria("time", true)}
          >
            <option value="">{timePlaceholder}</option>
            {slots.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </SelectControl>
        </Field>
      </div>

      <Field id="customerName" label="Your name" error={errors.customerName}>
        <input
          id="customerName"
          name="customerName"
          type="text"
          required
          autoComplete="name"
          value={request.customerName}
          onChange={(e) => update("customerName", e.target.value)}
          className={CONTROL_CLASS}
          {...aria("customerName")}
        />
      </Field>

      <Field id="phone" label="Phone number" helper="We'll use this number on WhatsApp." error={errors.phone}>
        <input
          id="phone"
          name="phone"
          type="tel"
          required
          autoComplete="tel"
          value={request.phone}
          onChange={(e) => update("phone", e.target.value)}
          className={CONTROL_CLASS}
          {...aria("phone", true)}
        />
      </Field>

      <ErrorSummary errors={errors} />

      <Button type="submit" size="lg" className="h-12 text-sm font-semibold tracking-wide uppercase">
        Continue
      </Button>

      <div aria-live="polite">
        {sentUrl ? (
          <div className="flex flex-col items-center gap-4 rounded-lg bg-muted p-4 text-center">
            <p>WhatsApp should open with your booking details. Send the message there to request your appointment.</p>
            <a
              href={sentUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-11 px-5")}
            >
              <MessageCircle aria-hidden="true" />
              Open WhatsApp
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        ) : null}
      </div>
    </form>
  );
}
