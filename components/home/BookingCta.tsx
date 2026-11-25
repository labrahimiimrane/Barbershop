import { BookingLink } from "@/components/site/BookingLink";

export function BookingCta() {
  return (
    <section aria-labelledby="cta-title" className="px-6 py-20 text-center sm:py-28">
      <h2 id="cta-title" className="font-heading text-3xl font-bold sm:text-5xl">
        Ready for a fresh cut?
      </h2>
      <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
        Message us on WhatsApp to request your appointment. We&apos;ll confirm your time as soon as possible.
      </p>
      <div className="mt-8">
        <BookingLink />
      </div>
    </section>
  );
}
