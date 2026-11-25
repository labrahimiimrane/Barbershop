import { Star } from "lucide-react";
import { TESTIMONIALS } from "@/lib/data/testimonials";
import { normalizeRating } from "@/lib/format";
import { SectionHeading } from "./SectionHeading";

function Rating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1">
      <span className="sr-only">Rated {rating} out of 5</span>
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          aria-hidden="true"
          className={i < rating ? "size-4 fill-primary text-primary" : "size-4 text-muted-foreground/40"}
        />
      ))}
    </div>
  );
}

export function Testimonials() {
  if (TESTIMONIALS.length === 0) return null;

  return (
    <section id="reviews" aria-labelledby="testimonials-title" className="px-6 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading id="testimonials-title" eyebrow="Reviews" title="What our clients say" />
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((testimonial) => {
            const rating = normalizeRating(testimonial.rating);
            return (
              <li key={testimonial.id}>
                <figure className="flex h-full flex-col gap-4 rounded-xl bg-card p-6 ring-1 ring-foreground/10 transition-[transform,box-shadow] duration-300 motion-safe:hover:-translate-y-1 hover:shadow-lg hover:shadow-black/40">
                  {rating !== null ? <Rating rating={rating} /> : null}
                  <blockquote className="flex-1 text-foreground/90">“{testimonial.text}”</blockquote>
                  <figcaption className="text-sm font-semibold text-primary">{testimonial.customerName}</figcaption>
                </figure>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
