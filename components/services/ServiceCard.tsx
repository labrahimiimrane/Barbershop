import { Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardFooter, CardHeader } from "@/components/ui/card";
import { BookingLink } from "@/components/site/BookingLink";
import type { Service } from "@/lib/data/types";
import { formatPrice } from "@/lib/format";
import { serviceBookingMessage } from "@/lib/whatsapp";

interface ServiceCardProps {
  service: Service;
  headingLevel?: "h2" | "h3";
}

export function ServiceCard({ service, headingLevel: Heading = "h3" }: ServiceCardProps) {
  return (
    <Card className="h-full gap-5 transition-colors hover:ring-primary/40">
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
          message={serviceBookingMessage(service)}
          ariaLabel={`Book ${service.name} on WhatsApp (opens in a new tab)`}
          className="h-10 w-full"
        />
      </CardFooter>
    </Card>
  );
}
