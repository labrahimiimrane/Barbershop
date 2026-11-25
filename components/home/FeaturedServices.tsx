import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { ServiceCard } from "@/components/services/ServiceCard";
import { FEATURED_SERVICES } from "@/lib/data/services";
import { cn } from "@/lib/utils";
import { SectionHeading } from "./SectionHeading";

export function FeaturedServices() {
  if (FEATURED_SERVICES.length === 0) return null;

  return (
    <section id="services" aria-labelledby="services-title" className="bg-card/40 px-6 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          id="services-title"
          eyebrow="Services"
          title="Popular services"
          description="Every service includes a consultation and a hot towel finish."
        />
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURED_SERVICES.map((service) => (
            <li key={service.id}>
              <ServiceCard service={service} />
            </li>
          ))}
        </ul>
        <div className="mt-10 text-center">
          <Link href="/services" className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-11 px-5")}>
            View all services
            <ArrowRight aria-hidden="true" className="transition-transform duration-300 motion-safe:group-hover/button:translate-x-0.5 motion-safe:group-focus-visible/button:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
