import Image from "next/image";
import { BARBERS } from "@/lib/data/barbers";
import { SectionHeading } from "./SectionHeading";

export function TeamPreview() {
  if (BARBERS.length === 0) return null;

  return (
    <section id="barbers" aria-labelledby="team-title" className="px-6 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading id="team-title" eyebrow="The team" title="Meet your barbers" />
        <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {BARBERS.map((barber) => (
            <li key={barber.id} className="group">
              <div className="relative aspect-[4/5] overflow-hidden rounded-xl ring-1 ring-foreground/10">
                <Image
                  src={barber.image}
                  alt={`Portrait of ${barber.name}`}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <h3 className="mt-5 font-heading text-2xl font-semibold">{barber.name}</h3>
              <p className="text-sm font-medium tracking-wide text-primary uppercase">{barber.role}</p>
              <ul aria-label={`${barber.name}'s specialties`} className="mt-3 flex flex-wrap gap-2">
                {barber.specialties.map((specialty) => (
                  <li key={specialty} className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">
                    {specialty}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
