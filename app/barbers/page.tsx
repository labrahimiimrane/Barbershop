import type { Metadata } from "next";
import { BarberCard } from "@/components/barbers/BarberCard";
import { WhatsAppChatLink } from "@/components/site/WhatsAppChatLink";
import { BARBERS } from "@/lib/data/barbers";
import { BUSINESS } from "@/lib/data/business";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Our Barbers",
  description: `Meet the barbers at ${BUSINESS.name}: specialists in fades, classic cuts, beard sculpting, and hot towel shaves. Book with your favourite on WhatsApp.`,
  path: "/barbers",
});

export default function BarbersPage() {
  return (
    <main id="main" tabIndex={-1} className="flex-1 px-6 py-16 focus:outline-none sm:py-24">
      <div className="mx-auto max-w-6xl">
        <header className="mx-auto mb-12 max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-[0.3em] text-primary uppercase">The team</p>
          <h1 className="mt-3 font-heading text-4xl font-bold sm:text-5xl">Meet the Barbers</h1>
          <p className="mt-4 text-muted-foreground">
            Skilled hands, sharp eyes, and years behind the chair. Choose your barber and book in seconds.
          </p>
        </header>

        {BARBERS.length === 0 ? (
          <div className="mx-auto max-w-xl rounded-xl bg-card p-8 text-center ring-1 ring-foreground/10">
            <p className="text-muted-foreground">Our team page is being updated. Message us on WhatsApp to book.</p>
            <div className="mt-6">
              <WhatsAppChatLink />
            </div>
          </div>
        ) : (
          <ul className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {BARBERS.map((barber) => (
              <li key={barber.id}>
                <BarberCard barber={barber} headingLevel="h2" />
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
