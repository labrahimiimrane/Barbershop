"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import { BookingLink } from "@/components/site/BookingLink";
import { Button } from "@/components/ui/button";
import { getTimeSlots, NO_PREFERENCE, resolveBookingParams, todayIso, weekdayName, type BookingRequest } from "@/lib/booking";
import { BARBERS } from "@/lib/data/barbers";
import { BUSINESS } from "@/lib/data/business";
import { SERVICES } from "@/lib/data/services";
import { formatPrice } from "@/lib/format";
import { CONTROL_CLASS, Field, SelectControl } from "./Field";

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
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- read the client clock once after mount
    setNow(new Date());
  }, []);

  const slots = useMemo(
    () => (request.date ? getTimeSlots(request.date, BUSINESS.openingHours, now ?? undefined) : []),
    [request.date, now],
  );

  function update<K extends keyof BookingRequest>(key: K, value: BookingRequest[K]) {
    setSubmitted(false);
    setRequest((current) => ({ ...current, [key]: value }));
  }

  function handleDateChange(date: string) {
    const nextSlots = date ? getTimeSlots(date, BUSINESS.openingHours, now ?? undefined) : [];
    setSubmitted(false);
    setRequest((current) => ({
      ...current,
      date,
      time: nextSlots.includes(current.time) ? current.time : "",
    }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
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
    <form onSubmit={handleSubmit} className="flex flex-col gap-6 rounded-xl bg-card p-6 ring-1 ring-foreground/10 sm:p-8">
      <Field id="service" label="Service">
        <SelectControl id="service" name="service" required value={request.serviceId} onChange={(e) => update("serviceId", e.target.value)}>
          <option value="">Select a service</option>
          {SERVICES.map((service) => (
            <option key={service.id} value={service.id}>
              {service.name} · {formatPrice(service.price)} · {service.durationMinutes} min
            </option>
          ))}
        </SelectControl>
      </Field>

      <Field id="barber" label="Barber">
        <SelectControl id="barber" name="barber" value={request.barberId} onChange={(e) => update("barberId", e.target.value)}>
          <option value={NO_PREFERENCE}>No preference</option>
          {BARBERS.map((barber) => (
            <option key={barber.id} value={barber.id}>
              {barber.name}
            </option>
          ))}
        </SelectControl>
      </Field>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="date" label="Date">
          <input
            id="date"
            name="date"
            type="date"
            required
            min={now ? todayIso(now) : undefined}
            value={request.date}
            onChange={(e) => handleDateChange(e.target.value)}
            className={CONTROL_CLASS}
          />
        </Field>

        <Field id="time" label="Time" helper={timeHelper}>
          <SelectControl
            id="time"
            name="time"
            required
            disabled={!request.date}
            aria-describedby="time-help"
            value={request.time}
            onChange={(e) => update("time", e.target.value)}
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

      <Field id="customerName" label="Your name">
        <input
          id="customerName"
          name="customerName"
          type="text"
          required
          autoComplete="name"
          value={request.customerName}
          onChange={(e) => update("customerName", e.target.value)}
          className={CONTROL_CLASS}
        />
      </Field>

      <Field id="phone" label="Phone number" helper="We'll use this number on WhatsApp.">
        <input
          id="phone"
          name="phone"
          type="tel"
          required
          autoComplete="tel"
          aria-describedby="phone-help"
          value={request.phone}
          onChange={(e) => update("phone", e.target.value)}
          className={CONTROL_CLASS}
        />
      </Field>

      <Button type="submit" size="lg" className="h-12 text-sm font-semibold tracking-wide uppercase">
        Continue
      </Button>

      <div aria-live="polite">
        {submitted ? (
          <div className="flex flex-col items-center gap-4 rounded-lg bg-muted p-4 text-center">
            <p>Online sending is almost ready. For now, tap below to message us on WhatsApp.</p>
            <BookingLink />
          </div>
        ) : null}
      </div>
    </form>
  );
}
