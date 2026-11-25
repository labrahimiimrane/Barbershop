export type OpeningHours =
  | { day: string; open: string; close: string; closed?: false }
  | { day: string; closed: true };

export interface SocialLink {
  platform: string;
  url: string;
}

export interface BusinessInfo {
  name: string;
  tagline: string;
  description: string;
  address: string;
  mapUrl: string;
  phone: string;
  /** International format, digits only (used in wa.me links). */
  whatsappNumber: string;
  openingHours: OpeningHours[];
  socialLinks: SocialLink[];
}

export interface Service {
  /** Stable slug, referenced by booking and service CTAs. */
  id: string;
  name: string;
  description: string;
  price: number;
  durationMinutes: number;
  featured?: boolean;
}

export interface Barber {
  /** Stable slug, referenced by booking and barber CTAs. */
  id: string;
  name: string;
  role: string;
  bio: string;
  specialties: string[];
  /** Path under public/. */
  image: string;
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  category?: string;
  featured?: boolean;
}

export interface Testimonial {
  id: string;
  customerName: string;
  text: string;
  /** Integer 1-5. */
  rating?: number;
}
