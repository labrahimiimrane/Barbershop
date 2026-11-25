import type { Metadata } from "next";
import { ServiceCard } from "@/components/services/ServiceCard";
import { WhatsAppChatLink } from "@/components/site/WhatsAppChatLink";
import { BUSINESS } from "@/lib/data/business";
import { pageMetadata } from "@/lib/site";
import { SERVICES } from "@/lib/data/services";

export const metadata: Metadata = pageMetadata({
  title: "Services & Pricing",
  description: `Haircuts, fades, beard sculpting, and hot towel shaves at ${BUSINESS.name}, with prices and durations. Book on WhatsApp.`,
  path: "/services",
});

export default function ServicesPage() {
  return (
    <main id="main" tabIndex={-1} className="flex-1 px-6 py-16 focus:outline-none sm:py-24">
      <div className="mx-auto max-w-6xl">
        <header className="mx-auto mb-12 max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-[0.3em] text-primary uppercase">Our menu</p>
          <h1 className="mt-3 font-heading text-4xl font-bold sm:text-5xl">Services &amp; Pricing</h1>
          <p className="mt-4 text-muted-foreground">
            Every service includes a consultation and a hot towel finish. Prices and times are estimates.
          </p>
        </header>

        {SERVICES.length === 0 ? (
          <div className="mx-auto max-w-xl rounded-xl bg-card p-8 text-center ring-1 ring-foreground/10">
            <p className="text-muted-foreground">
              Our service menu is being updated. Message us on WhatsApp for prices.
            </p>
            <div className="mt-6">
              <WhatsAppChatLink />
            </div>
          </div>
        ) : (
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => (
              <li key={service.id}>
                <ServiceCard service={service} headingLevel="h2" />
              </li>
            ))}
          </ul>
        )}

        <p className="mx-auto mt-12 max-w-2xl text-center text-sm text-muted-foreground">
          Tap <span className="text-foreground">Book</span> to request a time on WhatsApp. Your appointment is
          confirmed once the shop replies.
        </p>
      </div>
    </main>
  );
}
