import type { Metadata } from "next";
import { Suspense } from "react";
import { BookingForm } from "@/components/booking/BookingForm";
import { BUSINESS } from "@/lib/data/business";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Book an Appointment",
  description: `Request an appointment at ${BUSINESS.name}: choose a service, barber, date, and time.`,
  path: "/book",
});

function BookingFormFallback() {
  return (
    <div className="flex flex-col gap-6 rounded-xl bg-card p-6 ring-1 ring-foreground/10 sm:p-8" aria-busy="true">
      <p className="sr-only">Loading booking form…</p>
      {Array.from({ length: 5 }, (_, i) => (
        <div key={i} aria-hidden="true" className="flex flex-col gap-2">
          <div className="h-4 w-24 animate-pulse rounded bg-muted" />
          <div className="h-11 animate-pulse rounded-lg bg-muted" />
        </div>
      ))}
    </div>
  );
}

export default function BookPage() {
  return (
    <main id="main" tabIndex={-1} className="flex-1 px-6 py-16 focus:outline-none sm:py-24">
      <div className="mx-auto max-w-2xl">
        <header className="mb-10 text-center">
          <p className="text-xs font-semibold tracking-[0.3em] text-primary uppercase">Booking</p>
          <h1 className="mt-3 font-heading text-4xl font-bold sm:text-5xl">Book an Appointment</h1>
          <p className="mt-4 text-muted-foreground">
            Choose your service, barber, and a time that suits you. Appointments are requests: we&apos;ll confirm
            your time with you on WhatsApp.
          </p>
        </header>
        <Suspense fallback={<BookingFormFallback />}>
          <BookingForm />
        </Suspense>
      </div>
    </main>
  );
}
