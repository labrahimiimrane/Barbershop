import type { BusinessInfo } from "./types";

const ADDRESS = "24 Foundry Lane, Old Town";

export const BUSINESS: BusinessInfo = {
  name: "Brass & Blade",
  tagline: "Sharp cuts. Classic craft.",
  description:
    "Brass & Blade is a neighbourhood barbershop built on old-school technique and modern style. Settle into a leather chair, enjoy a hot towel and a good conversation, and leave looking your sharpest.",
  address: ADDRESS,
  mapUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS)}`,
  phone: "+212 609 932 517",
  whatsappNumber: "212609932517",
  openingHours: [
    { day: "Monday", closed: true },
    { day: "Tuesday", open: "09:00", close: "19:00" },
    { day: "Wednesday", open: "09:00", close: "19:00" },
    { day: "Thursday", open: "09:00", close: "21:00" },
    { day: "Friday", open: "09:00", close: "21:00" },
    { day: "Saturday", open: "08:00", close: "18:00" },
    { day: "Sunday", open: "10:00", close: "16:00" },
  ],
  socialLinks: [
    { platform: "instagram", url: "https://www.instagram.com/" },
    { platform: "facebook", url: "https://www.facebook.com/" },
  ],
};
