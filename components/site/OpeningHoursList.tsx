import type { OpeningHours } from "@/lib/data/types";
import { formatHours } from "@/lib/format";

/** Weekly opening hours as a definition list; closed days are muted. */
export function OpeningHoursList({ hours }: { hours: OpeningHours[] }) {
  return (
    <dl className="mt-4 divide-y divide-border">
      {hours.map((entry) => (
        <div key={entry.day} className="flex justify-between py-2.5">
          <dt>{entry.day}</dt>
          <dd className={entry.closed ? "text-muted-foreground" : "text-foreground"}>{formatHours(entry)}</dd>
        </div>
      ))}
    </dl>
  );
}
