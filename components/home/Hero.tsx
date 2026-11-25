import Image from "next/image";
import { BUSINESS } from "@/lib/data/business";
import { BookingLink } from "@/components/site/BookingLink";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative isolate flex min-h-[85svh] items-center overflow-hidden">
      <Image
        src="/images/hero.jpg"
        alt="Barbershop interior with black leather chairs, brick walls, and warm pendant lights"
        fill
        fetchPriority="high"
        loading="eager"
        sizes="100vw"
        className="-z-20 object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-background via-background/80 to-background/40" />
      <div className="mx-auto w-full max-w-6xl px-6 py-24">
        <p className="text-xs font-semibold tracking-[0.35em] text-primary uppercase motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-700 motion-safe:fill-mode-both">Barbershop · Est. 2012</p>
        <h1 id="hero-title" className="mt-4 font-heading text-5xl font-bold sm:text-7xl motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-700 motion-safe:fill-mode-both motion-safe:delay-100">
          {BUSINESS.name}
        </h1>
        <p className="mt-4 max-w-xl text-lg text-muted-foreground sm:text-xl motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-700 motion-safe:fill-mode-both motion-safe:delay-200">{BUSINESS.tagline}</p>
        <div className="mt-10 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-700 motion-safe:fill-mode-both motion-safe:delay-300">
          <BookingLink />
        </div>
      </div>
    </section>
  );
}
