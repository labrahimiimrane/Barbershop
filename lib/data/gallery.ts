import type { GalleryImage } from "./types";

export const GALLERY: GalleryImage[] = [
  { id: "skin-fade", src: "/images/gallery/skin-fade.svg", alt: "Skin fade with a sharp side part", category: "Fades", featured: true },
  { id: "classic-pompadour", src: "/images/gallery/classic-pompadour.svg", alt: "Classic pompadour with a polished finish", category: "Classic", featured: true },
  { id: "beard-sculpt", src: "/images/gallery/beard-sculpt.svg", alt: "Full beard sculpted with clean cheek lines", category: "Beards", featured: true },
  { id: "textured-crop", src: "/images/gallery/textured-crop.svg", alt: "Textured crop with a low taper", category: "Modern", featured: true },
  { id: "hot-towel-shave", src: "/images/gallery/hot-towel-shave.svg", alt: "Straight-razor shave after hot towel prep", category: "Shaves" },
  { id: "shop-interior", src: "/images/gallery/shop-interior.svg", alt: "Leather barber chairs and brass mirrors inside the shop", category: "Shop" },
];

export const FEATURED_GALLERY = GALLERY.filter((image) => image.featured);
