import type { Ref } from "react";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { BookingRequest } from "@/lib/booking";
import { BookingSummary } from "./BookingSummary";

interface BookingReviewProps {
  request: BookingRequest;
  onEdit: () => void;
  onSend: () => void;
  headingRef: Ref<HTMLHeadingElement>;
}

export function BookingReview({ request, onEdit, onSend, headingRef }: BookingReviewProps) {
  return (
    <section
      aria-labelledby="review-title"
      className="flex flex-col gap-6 rounded-xl bg-card p-6 ring-1 ring-foreground/10 sm:p-8 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2 motion-safe:duration-300"
    >
      <h2 id="review-title" ref={headingRef} tabIndex={-1} className="font-heading text-2xl font-semibold focus:outline-none">
        Review your request
      </h2>
      <BookingSummary request={request} />
      <p className="text-sm text-muted-foreground">
        Sending opens WhatsApp with these details. We&apos;ll confirm your appointment there.
      </p>
      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <Button type="button" variant="outline" size="lg" className="h-12 px-5" onClick={onEdit}>
          Edit details
        </Button>
        <Button
          type="button"
          size="lg"
          className="h-12 px-6 text-sm font-semibold tracking-wide uppercase"
          onClick={onSend}
          aria-label="Send on WhatsApp (opens in a new tab)"
        >
          <MessageCircle aria-hidden="true" />
          Send on WhatsApp
        </Button>
      </div>
    </section>
  );
}
