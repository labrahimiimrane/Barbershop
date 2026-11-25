import type { Metadata } from "next";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { BookingLink } from "@/components/site/BookingLink";
import { BUSINESS } from "@/lib/data/business";
import { pageMetadata } from "@/lib/site";
import { GALLERY } from "@/lib/data/gallery";

export const metadata: Metadata = pageMetadata({
  title: "Gallery",
  description: `Fades, classic cuts, beard work, and shaves from the chairs at ${BUSINESS.name}. See our work, then book on WhatsApp.`,
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <main id="main" tabIndex={-1} className="flex-1 px-6 py-16 focus:outline-none sm:py-24">
      <div className="mx-auto max-w-6xl">
        <header className="mx-auto mb-12 max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-[0.3em] text-primary uppercase">Our work</p>
          <h1 className="mt-3 font-heading text-4xl font-bold sm:text-5xl">Gallery</h1>
          <p className="mt-4 text-muted-foreground">
            A look at recent cuts, fades, and beard work from our chairs. Tap any photo to see it larger.
          </p>
        </header>

        {GALLERY.length === 0 ? (
          <p className="mx-auto max-w-xl rounded-xl bg-card p-8 text-center text-muted-foreground ring-1 ring-foreground/10">
            New photos are on the way. Check back soon.
          </p>
        ) : (
          <GalleryGrid images={GALLERY} className="grid-cols-2 lg:grid-cols-3" />
        )}

        <div className="mt-16 text-center">
          <p className="font-heading text-2xl font-semibold">Like what you see?</p>
          <div className="mt-6">
            <BookingLink />
          </div>
        </div>
      </div>
    </main>
  );
}
