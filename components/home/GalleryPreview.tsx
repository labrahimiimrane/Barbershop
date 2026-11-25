import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { buttonVariants } from "@/components/ui/button";
import { FEATURED_GALLERY } from "@/lib/data/gallery";
import { cn } from "@/lib/utils";
import { SectionHeading } from "./SectionHeading";

export function GalleryPreview() {
  if (FEATURED_GALLERY.length === 0) return null;

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="bg-card/40 px-6 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading id="gallery-title" eyebrow="Our work" title="Fresh from the chair" />
        <GalleryGrid images={FEATURED_GALLERY} className="grid-cols-2 lg:grid-cols-4" />
        <div className="mt-10 text-center">
          <Link href="/gallery" className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-11 px-5")}>
            View full gallery
            <ArrowRight aria-hidden="true" className="transition-transform duration-300 motion-safe:group-hover/button:translate-x-0.5 motion-safe:group-focus-visible/button:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
