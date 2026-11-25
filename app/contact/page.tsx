import type { Metadata } from "next";
import type { ReactNode } from "react";
import { MapPin, Phone } from "lucide-react";
import { BookingLink } from "@/components/site/BookingLink";
import { OpeningHoursList } from "@/components/site/OpeningHoursList";
import { WhatsAppChatLink } from "@/components/site/WhatsAppChatLink";
import { buttonVariants } from "@/components/ui/button";
import { BUSINESS } from "@/lib/data/business";
import { SHOP_PHONE } from "@/lib/whatsapp";
import { pageMetadata } from "@/lib/site";
import { formatPlatformName, phoneHref } from "@/lib/format";
import { cn } from "@/lib/utils";

export const metadata: Metadata = pageMetadata({
  title: "Contact & Location",
  description: `Call, message on WhatsApp, or visit ${BUSINESS.name} at ${BUSINESS.address}. Opening hours and directions.`,
  path: "/contact",
});

function Card({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="flex flex-col rounded-xl bg-card p-6 ring-1 ring-foreground/10 sm:p-8 transition-[transform,box-shadow] duration-300 motion-safe:hover:-translate-y-1 hover:shadow-lg hover:shadow-black/40">
      <h2 id={id} className="font-heading text-2xl font-semibold">
        {title}
      </h2>
      {children}
    </section>
  );
}

/** Decorative, CSS-only map motif. The address and "View on map" carry the information. */
function MapPanel() {
  return (
    <div
      aria-hidden="true"
      className="relative mt-6 flex h-44 items-center justify-center overflow-hidden rounded-lg bg-background ring-1 ring-foreground/10 [background-image:repeating-linear-gradient(0deg,transparent_0_23px,color-mix(in_oklch,var(--primary)_12%,transparent)_23px_24px),repeating-linear-gradient(90deg,transparent_0_23px,color-mix(in_oklch,var(--primary)_12%,transparent)_23px_24px)]"
    >
      <div className="absolute size-28 rounded-full border border-primary/20" />
      <div className="absolute size-16 rounded-full border border-primary/30" />
      <MapPin className="relative size-9 fill-primary/20 text-primary" />
    </div>
  );
}

export default function ContactPage() {
  return (
    <main id="main" tabIndex={-1} className="flex-1 px-6 py-16 focus:outline-none sm:py-24">
      <div className="mx-auto max-w-5xl">
        <header className="mx-auto mb-12 max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-[0.3em] text-primary uppercase">Visit us</p>
          <h1 className="mt-3 font-heading text-4xl font-bold sm:text-5xl">Contact &amp; Location</h1>
          <p className="mt-4 text-muted-foreground">
            Call us, send a WhatsApp message, or drop by the shop. We&apos;d love to see you in the chair.
          </p>
        </header>

        <div className="grid gap-6 md:grid-cols-2">
          <Card id="touch-title" title="Get in touch">
            <a
              href={phoneHref(SHOP_PHONE)}
              className="mt-4 inline-flex items-center gap-2 rounded-sm text-lg font-medium hover:text-primary focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
            >
              <Phone aria-hidden="true" className="size-5 text-primary" />
              {SHOP_PHONE}
            </a>
            <p className="mt-2 text-sm text-muted-foreground">Questions? Message us any time on WhatsApp.</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <BookingLink />
              <WhatsAppChatLink className="h-12" />
            </div>
          </Card>

          <Card id="find-title" title="Find us">
            <address className="mt-4 flex items-start gap-2 text-muted-foreground not-italic">
              <MapPin aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-primary" />
              {BUSINESS.address}
            </address>
            <MapPanel />
            <a
              href={BUSINESS.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View on map (opens Google Maps in a new tab)"
              className={cn(buttonVariants({ variant: "outline", size: "lg" }), "mt-6 h-11 self-start px-5")}
            >
              View on map
            </a>
          </Card>

          <Card id="hours-title" title="Opening hours">
            {BUSINESS.openingHours.length > 0 ? (
              <OpeningHoursList hours={BUSINESS.openingHours} />
            ) : (
              <p className="mt-4 text-muted-foreground">Opening hours coming soon.</p>
            )}
          </Card>

          {BUSINESS.socialLinks.length > 0 ? (
            <Card id="social-title" title="Follow us">
              <p className="mt-2 text-sm text-muted-foreground">See our latest cuts and news.</p>
              <ul className="mt-4 flex flex-col gap-3">
                {BUSINESS.socialLinks.map((social) => (
                  <li key={social.platform}>
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center rounded-sm text-lg font-medium underline-offset-4 hover:text-primary hover:underline focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
                    >
                      {formatPlatformName(social.platform)}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </li>
                ))}
              </ul>
            </Card>
          ) : null}
        </div>
      </div>
    </main>
  );
}
