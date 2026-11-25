import { BookingCta } from "@/components/home/BookingCta";
import { FeaturedServices } from "@/components/home/FeaturedServices";
import { GalleryPreview } from "@/components/home/GalleryPreview";
import { Hero } from "@/components/home/Hero";
import { HoursLocation } from "@/components/home/HoursLocation";
import { Intro } from "@/components/home/Intro";
import { TeamPreview } from "@/components/home/TeamPreview";
import { Testimonials } from "@/components/home/Testimonials";
import { BUSINESS } from "@/lib/data/business";
import { SHOP_PHONE } from "@/lib/whatsapp";
import { SERVICES } from "@/lib/data/services";
import { formatPrice } from "@/lib/format";
import { OG_IMAGE, SITE_URL } from "@/lib/site";

/** schema.org HairSalon description of the shop, built from the business data. */
function businessJsonLd() {
  const prices = SERVICES.map((service) => service.price);
  return {
    "@context": "https://schema.org",
    "@type": "HairSalon",
    name: BUSINESS.name,
    description: BUSINESS.description,
    url: SITE_URL,
    image: `${SITE_URL}${OG_IMAGE.url}`,
    telephone: SHOP_PHONE,
    address: { "@type": "PostalAddress", streetAddress: BUSINESS.address },
    ...(prices.length > 0
      ? { priceRange: `${formatPrice(Math.min(...prices))} – ${formatPrice(Math.max(...prices))}` }
      : {}),
    openingHoursSpecification: BUSINESS.openingHours.flatMap((entry) =>
      entry.closed
        ? []
        : [
            {
              "@type": "OpeningHoursSpecification",
              dayOfWeek: `https://schema.org/${entry.day}`,
              opens: entry.open,
              closes: entry.close,
            },
          ],
    ),
    sameAs: BUSINESS.socialLinks.map((link) => link.url),
  };
}

export default function Home() {
  return (
    <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
      <script
        type="application/ld+json"
        // Static, author-controlled data; "<" is escaped as the Next.js docs recommend for inline JSON.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(businessJsonLd()).replace(/</g, "\\u003c") }}
      />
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
