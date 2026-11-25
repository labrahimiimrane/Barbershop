import Image from "next/image";
import { BookingLink } from "@/components/site/BookingLink";
import type { Barber } from "@/lib/data/types";

interface BarberCardProps {
  barber: Barber;
  headingLevel?: "h2" | "h3";
}

export function BarberCard({ barber, headingLevel: Heading = "h3" }: BarberCardProps) {
  return (
    <article className="group flex h-full flex-col rounded-xl transition-[transform,box-shadow] duration-300 motion-safe:hover:-translate-y-1 hover:shadow-lg hover:shadow-black/40">
      <div className="relative aspect-[4/5] overflow-hidden rounded-xl ring-1 ring-foreground/10">
        <Image
          src={barber.image}
          alt={`Portrait of ${barber.name}`}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <Heading className="mt-5 font-heading text-2xl font-semibold">{barber.name}</Heading>
      <p className="text-sm font-medium tracking-wide text-primary uppercase">{barber.role}</p>
      <p className="mt-3 text-muted-foreground">{barber.bio}</p>
      <ul aria-label={`${barber.name}'s specialties`} className="mt-4 flex flex-wrap gap-2">
        {barber.specialties.map((specialty) => (
          <li key={specialty} className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">
            {specialty}
          </li>
        ))}
      </ul>
      <div className="mt-auto pt-6">
        <BookingLink
          label="Book"
          barber={barber.id}
          ariaLabel={`Book with ${barber.name}`}
          className="h-11 w-full"
        />
      </div>
    </article>
  );
}
