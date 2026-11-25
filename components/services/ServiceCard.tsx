import { Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardFooter, CardHeader } from "@/components/ui/card";
import { BookingLink } from "@/components/site/BookingLink";
import type { Service } from "@/lib/data/types";
import { formatPrice } from "@/lib/format";

interface ServiceCardProps {
  service: Service;
  headingLevel?: "h2" | "h3";
}

export function ServiceCard({ service, headingLevel: Heading = "h3" }: ServiceCardProps) {
  return (
    <Card className="h-full gap-5 transition-[transform,box-shadow,color] duration-300 hover:ring-primary/40 motion-safe:hover:-translate-y-1 hover:shadow-lg hover:shadow-black/40">
      <CardHeader className="gap-2">
        {service.featured ? <Badge className="mb-1 tracking-wide uppercase">Popular</Badge> : null}
        <Heading className="font-heading text-xl font-semibold">{service.name}</Heading>
        <CardDescription>{service.description}</CardDescription>
      </CardHeader>
      <CardContent className="mt-auto flex items-center justify-between">
        <span className="font-heading text-2xl font-bold text-primary">{formatPrice(service.price)}</span>
        <span className="flex items-center gap-1.5 text-muted-foreground">
          <Clock aria-hidden="true" className="size-4" />
          {service.durationMinutes} min
        </span>
      </CardContent>
      <CardFooter className="border-t-0 bg-transparent pt-0">
        <BookingLink
          label="Book"
          service={service.id}
          ariaLabel={`Book ${service.name}`}
          className="h-11 w-full"
        />
      </CardFooter>
    </Card>
  );
}
