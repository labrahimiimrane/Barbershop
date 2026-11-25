import { formatBookingDate, type BookingRequest } from "@/lib/booking";
import { BARBERS } from "@/lib/data/barbers";
import { SERVICES } from "@/lib/data/services";
import { formatPrice } from "@/lib/format";

/** Read-only summary of a validated booking request. User text is rendered as plain React text. */
export function BookingSummary({ request }: { request: BookingRequest }) {
  const service = SERVICES.find((s) => s.id === request.serviceId);
  const barber = BARBERS.find((b) => b.id === request.barberId);
  const rows: [string, string][] = [
    ["Service", service ? `${service.name} · ${formatPrice(service.price)} · ${service.durationMinutes} min` : request.serviceId],
    ["Barber", barber ? barber.name : "No preference"],
    ["Date", formatBookingDate(request.date)],
    ["Time", request.time],
    ["Name", request.customerName.trim()],
    ["Phone", request.phone.trim()],
  ];

  return (
    <dl className="divide-y divide-border rounded-lg bg-muted/50 px-4 ring-1 ring-foreground/10">
      {rows.map(([label, value]) => (
        <div key={label} className="flex flex-col gap-1 py-3 sm:flex-row sm:justify-between sm:gap-6">
          <dt className="text-sm text-muted-foreground">{label}</dt>
          <dd className="font-medium break-words sm:text-right">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
