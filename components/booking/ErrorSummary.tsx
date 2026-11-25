import { BOOKING_FIELD_LABELS, BOOKING_FIELD_ORDER, type BookingErrors } from "@/lib/booking";

/** Announced summary of the fields that still need fixing, in form order. */
export function ErrorSummary({ errors }: { errors: BookingErrors }) {
  const labels = BOOKING_FIELD_ORDER.filter((field) => errors[field]).map((field) => BOOKING_FIELD_LABELS[field]);
  if (labels.length === 0) return null;

  return (
    <p role="alert" className="rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive">
      Please fix {labels.length} {labels.length === 1 ? "field" : "fields"}: {labels.join(", ")}.
    </p>
  );
}
