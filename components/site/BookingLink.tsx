import Link from "next/link";
import { CalendarCheck } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { bookingHref } from "@/lib/booking";
import { cn } from "@/lib/utils";

interface BookingLinkProps {
  /** Service.id to preselect on /book. */
  service?: string;
  /** Barber.id to preselect on /book. */
  barber?: string;
  label?: string;
  /** Accessible name when the visible label alone is ambiguous (e.g. repeated "Book"). */
  ariaLabel?: string;
  className?: string;
}

/** Primary booking CTA: links to the /book form, optionally preselected. */
export function BookingLink({ service, barber, label = "Book appointment", ariaLabel, className }: BookingLinkProps) {
  return (
    <Link
      href={bookingHref({ service, barber })}
      aria-label={ariaLabel}
      className={cn(buttonVariants({ size: "lg" }), "h-12 px-6 text-sm font-semibold tracking-wide uppercase", className)}
    >
      <CalendarCheck aria-hidden="true" />
      {label}
    </Link>
  );
}
