import Image from "next/image";
import { FEATURED_GALLERY } from "@/lib/data/gallery";
import { SectionHeading } from "./SectionHeading";

export function GalleryPreview() {
  if (FEATURED_GALLERY.length === 0) return null;

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="bg-card/40 px-6 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading id="gallery-title" eyebrow="Our work" title="Fresh from the chair" />
        <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {FEATURED_GALLERY.map((image) => (
            <li key={image.id} className="relative aspect-square overflow-hidden rounded-xl ring-1 ring-foreground/10">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(min-width: 1024px) 25vw, 50vw"
                className="object-cover transition-transform duration-500 hover:scale-105"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
