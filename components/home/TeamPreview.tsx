import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BarberCard } from "@/components/barbers/BarberCard";
import { buttonVariants } from "@/components/ui/button";
import { BARBERS } from "@/lib/data/barbers";
import { cn } from "@/lib/utils";
import { SectionHeading } from "./SectionHeading";

export function TeamPreview() {
  if (BARBERS.length === 0) return null;

  return (
    <section id="barbers" aria-labelledby="team-title" className="px-6 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading id="team-title" eyebrow="The team" title="Meet your barbers" />
        <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {BARBERS.map((barber) => (
            <li key={barber.id}>
              <BarberCard barber={barber} />
            </li>
          ))}
        </ul>
        <div className="mt-10 text-center">
          <Link href="/barbers" className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-11 px-5")}>
            Meet the whole team
            <ArrowRight aria-hidden="true" className="transition-transform duration-300 motion-safe:group-hover/button:translate-x-0.5 motion-safe:group-focus-visible/button:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
