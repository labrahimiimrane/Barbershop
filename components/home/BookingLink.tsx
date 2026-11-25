import { MessageCircle } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { BUSINESS } from "@/lib/data/business";
import { cn } from "@/lib/utils";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const GREETING = `Hi ${BUSINESS.name}, I'd like to book an appointment.`;

interface BookingLinkProps {
  className?: string;
  label?: string;
}

/** Primary booking CTA. Opens a general WhatsApp chat until the /book flow exists. */
export function BookingLink({ className, label = "Book appointment" }: BookingLinkProps) {
  return (
    <a
      href={buildWhatsAppUrl(BUSINESS.whatsappNumber, GREETING)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label} on WhatsApp (opens in a new tab)`}
      className={cn(
        buttonVariants({ size: "lg" }),
        "h-12 px-6 text-sm font-semibold tracking-wide uppercase",
        className,
      )}
    >
      <MessageCircle aria-hidden="true" />
      {label}
    </a>
  );
}
