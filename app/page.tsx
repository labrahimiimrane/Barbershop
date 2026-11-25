import { BookingCta } from "@/components/home/BookingCta";
import { FeaturedServices } from "@/components/home/FeaturedServices";
import { GalleryPreview } from "@/components/home/GalleryPreview";
import { Hero } from "@/components/home/Hero";
import { HoursLocation } from "@/components/home/HoursLocation";
import { Intro } from "@/components/home/Intro";
import { TeamPreview } from "@/components/home/TeamPreview";
import { Testimonials } from "@/components/home/Testimonials";

export default function Home() {
  return (
    <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
      <Hero />
      <Intro />
      <FeaturedServices />
      <TeamPreview />
      <GalleryPreview />
      <Testimonials />
      <HoursLocation />
      <BookingCta />
    </main>
  );
}
