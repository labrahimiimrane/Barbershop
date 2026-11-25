import { MapPin } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { BUSINESS } from "@/lib/data/business";
import { formatHours } from "@/lib/format";
import { cn } from "@/lib/utils";
import { SectionHeading } from "./SectionHeading";

export function HoursLocation() {
  return (
    <section id="contact" aria-labelledby="visit-title" className="bg-card/40 px-6 py-20 sm:py-28">
      <div className="mx-auto max-w-4xl">
        <SectionHeading id="visit-title" eyebrow="Visit us" title="Hours & location" />
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <h3 className="font-heading text-xl font-semibold">Opening hours</h3>
            <dl className="mt-4 divide-y divide-border">
              {BUSINESS.openingHours.map((entry) => (
                <div key={entry.day} className="flex justify-between py-2.5">
                  <dt>{entry.day}</dt>
                  <dd className={entry.closed ? "text-muted-foreground" : "text-foreground"}>
                    {formatHours(entry)}
                  </dd>
                </div>
              ))}
            </dl>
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
          </div>
        </div>
      </div>
    </section>
  );
}
