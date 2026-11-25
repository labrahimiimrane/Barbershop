import { Clock } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FEATURED_SERVICES } from "@/lib/data/services";
import { formatPrice } from "@/lib/format";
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
              <Card className="h-full transition-colors hover:ring-primary/40">
                <CardHeader>
                  <CardTitle className="text-xl font-semibold">
                    <h3>{service.name}</h3>
                  </CardTitle>
                  <CardDescription>{service.description}</CardDescription>
                </CardHeader>
                <CardContent className="mt-auto flex items-center justify-between">
                  <span className="font-heading text-2xl font-bold text-primary">{formatPrice(service.price)}</span>
                  <span className="flex items-center gap-1.5 text-muted-foreground">
                    <Clock aria-hidden="true" className="size-4" />
                    {service.durationMinutes} min
                  </span>
                </CardContent>
              </Card>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
