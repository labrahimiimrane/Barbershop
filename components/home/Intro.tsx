import { BUSINESS } from "@/lib/data/business";
import { SectionHeading } from "./SectionHeading";

export function Intro() {
  return (
    <section aria-labelledby="intro-title" className="px-6 py-20 sm:py-28">
      <SectionHeading id="intro-title" eyebrow="Welcome" title="A barbershop the old-fashioned way" className="mb-6" />
      <p className="mx-auto max-w-2xl text-center text-lg leading-relaxed text-muted-foreground">
        {BUSINESS.description}
      </p>
    </section>
  );
}
