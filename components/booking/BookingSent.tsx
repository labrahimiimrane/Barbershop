import Link from "next/link";
import type { Ref } from "react";
import { MessageCircle } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import type { BookingRequest } from "@/lib/booking";
import { cn } from "@/lib/utils";
import { BookingSummary } from "./BookingSummary";

interface BookingSentProps {
  request: BookingRequest;
  whatsappUrl: string;
  onReset: () => void;
  headingRef: Ref<HTMLHeadingElement>;
}

export function BookingSent({ request, whatsappUrl, onReset, headingRef }: BookingSentProps) {
  return (
    <section
      aria-labelledby="sent-title"
      className="flex flex-col gap-6 rounded-xl bg-card p-6 ring-1 ring-foreground/10 sm:p-8 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2 motion-safe:duration-300"
    >
      <div>
        <h2 id="sent-title" ref={headingRef} tabIndex={-1} className="font-heading text-2xl font-semibold focus:outline-none">
          Your request is ready to send
        </h2>
        <p className="mt-2 text-muted-foreground">WhatsApp should have opened with your booking details.</p>
      </div>

      <ol className="flex list-decimal flex-col gap-2 pl-5 marker:font-semibold marker:text-primary">
        <li>Send the message in WhatsApp. Your request isn&apos;t sent until you do.</li>
        <li>We&apos;ll check availability and reply on WhatsApp to confirm your time.</li>
        <li>Your appointment is only booked once we confirm it.</li>
      </ol>

      <BookingSummary request={request} />

      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(buttonVariants({ size: "lg" }), "h-12 px-5 text-sm font-semibold")}
        >
          <MessageCircle aria-hidden="true" />
          Open WhatsApp again
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
        <Button type="button" variant="outline" size="lg" className="h-12 px-5" onClick={onReset}>
          Make another booking
        </Button>
        <Link href="/" className={cn(buttonVariants({ variant: "ghost", size: "lg" }), "h-12 px-5")}>
          Back to home
        </Link>
      </div>
    </section>
  );
}
