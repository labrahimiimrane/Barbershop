import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { BUSINESS } from "@/lib/data/business";
import { cn } from "@/lib/utils";
import { OpeningHoursList } from "@/components/site/OpeningHoursList";
import { SectionHeading } from "./SectionHeading";

export function HoursLocation() {
  return (
    <section id="contact" aria-labelledby="visit-title" className="bg-card/40 px-6 py-20 sm:py-28">
      <div className="mx-auto max-w-4xl">
        <SectionHeading id="visit-title" eyebrow="Visit us" title="Hours & location" />
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <h3 className="font-heading text-xl font-semibold">Opening hours</h3>
            <OpeningHoursList hours={BUSINESS.openingHours} />
          </div>
          <div>
            <h3 className="font-heading text-xl font-semibold">Find us</h3>
            <address className="mt-4 flex items-start gap-2 text-muted-foreground not-italic">
              <MapPin aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-primary" />
              {BUSINESS.address}
            </address>
            <a
              href={BUSINESS.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View on map (opens Google Maps in a new tab)"
              className={cn(buttonVariants({ variant: "outline", size: "lg" }), "mt-6 h-11 px-5")}
            >
              View on map
            </a>
            <Link
              href="/contact"
              className="group mt-4 flex min-h-6 w-fit items-center gap-1.5 rounded-sm text-sm font-medium text-primary underline-offset-4 hover:underline focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
            >
              Contact details
              <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-300 motion-safe:group-hover:translate-x-0.5 motion-safe:group-focus-visible:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
