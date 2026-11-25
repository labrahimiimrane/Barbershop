import type { GalleryImage } from "./types";

export const GALLERY: GalleryImage[] = [
  { id: "skin-fade", src: "/images/gallery/skin-fade.jpg", alt: "Barber cutting a sharp undercut fade with clippers and a comb", category: "Fades", featured: true },
  { id: "classic-pompadour", src: "/images/gallery/classic-pompadour.jpg", alt: "Barber styling a slicked-back side part with a round brush and hairspray", category: "Classic", featured: true },
  { id: "beard-sculpt", src: "/images/gallery/beard-sculpt.jpg", alt: "Straight-razor line-up along a full, dark beard", category: "Beards", featured: true },
  { id: "textured-crop", src: "/images/gallery/textured-crop.jpg", alt: "Barber fading a client's hair in a book-lined barbershop", category: "Modern", featured: true },
  { id: "hot-towel-shave", src: "/images/gallery/hot-towel-shave.jpg", alt: "Straight-razor neckline finish on a short fade", category: "Shaves" },
  { id: "shop-interior", src: "/images/gallery/shop-interior.jpg", alt: "Black leather barber chair on a checkerboard floor", category: "Shop" },
];

export const FEATURED_GALLERY = GALLERY.filter((image) => image.featured);
