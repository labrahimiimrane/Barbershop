# Feature: Gallery

**From build-plan:** feature 5
**Build attempt:** 1
**Branch:** feature/gallery
**Status:** verified

## Goal

Add a dedicated `/gallery` page showing the curated collection of haircut and shop photos in a responsive grid. Selecting any photo opens a lightbox where visitors can view it larger and move between photos with prev/next buttons or the arrow keys. The homepage gallery preview reuses the same grid and lightbox and links to the full page.

## In scope

- **`/gallery` route** (`app/gallery/page.tsx`, static server component) with:
  - an `h1` of "Gallery";
  - a short intro line;
  - the gallery grid of every `GALLERY` entry, in data order;
  - a closing "Like what you see?" line with the generic `BookingLink`.
- **Gallery grid** (client component), a single component used on `/gallery` and the homepage preview:
  - Each tile is a `<button>` containing the thumbnail (`next/image`, square, `object-cover`).
  - Each tile's accessible name is `View larger: <alt>`.
  - Tiles have a visible focus ring and keep the existing hover scale.
- **Lightbox**, built on the existing shadcn `Dialog`:
  - Selecting a tile opens the dialog on that image, showing the image large with `object-contain`, fitting the viewport.
  - Below the image is a caption with the alt text, the category (when present), and an `n of total` counter.
  - The dialog's accessible name comes from a `DialogTitle` holding the alt text.
  - Prev/next:
    - "Previous image" and "Next image" icon buttons (Lucide `ChevronLeft`/`ChevronRight`), plus the ← and → keys while the dialog is open.
    - Navigation wraps around (from last to first and from first to last).
    - The buttons are hidden when there is only one image.
  - Closing:
    - Esc, the built-in close button, or a backdrop click closes the dialog.
    - On close, focus returns to the tile that opened it (Radix default).
- **No category filter.** The category shows only as caption text in the lightbox.
- **Homepage preview:**
  - `GalleryPreview` renders the shared grid with `FEATURED_GALLERY`, so its tiles also open the lightbox.
  - It adds a "View full gallery" link to `/gallery` below the grid.
  - It keeps `id="gallery"`.
- **Nav.** Change Gallery in `NAV_LINKS` from `/#gallery` to `/gallery`.
- **Page metadata.** Title "Gallery | Brass & Blade" and a one-line description.
- **Empty state.**
  - If `GALLERY` is empty, `/gallery` shows "New photos are on the way. Check back soon." in place of the grid.
  - The homepage preview keeps returning `null` when `FEATURED_GALLERY` is empty.
  - The grid component renders nothing for an empty array.

## Out of scope

- Category filtering, sorting, or tabs.
- Swipe gestures, zoom/pinch, a slideshow or autoplay, and deep-linkable image URLs (for example `?image=<id>`).
- Real photography. The existing placeholder SVGs stay.
- New gallery data fields or values.
- Animations beyond the Dialog's built-in fade and zoom and the existing hover scale (Feature 14).
- Active nav highlighting, and OG/social metadata beyond the title and description (Feature 12).

## Build loop

- `workflow.stepReview` is `feature`. Build all steps in `/implement`, then review the finished feature as a whole.
- `workflow.checkpointCommits` is `disabled`, so there are no checkpoint commits. `/complete` creates the single feature commit on `feature/gallery`.
- After each step, run `npm run lint` and `npm run build`. Both must pass.

## Build steps

- [x] **1. Gallery grid with lightbox, used on the homepage.**
  - Add `components/gallery/GalleryGrid.tsx` (`'use client'`) with the tile buttons, the Dialog lightbox, prev/next with wrap-around, the arrow-key handling, and the caption with its counter.
  - Use it in `components/home/GalleryPreview.tsx` and add the "View full gallery" link there.
  - **Done when:**
    - The built `/` HTML shows 4 tile buttons, each with `aria-label="View larger: <alt>"`, plus a link to `/gallery`.
    - On the dev server, clicking a tile opens the dialog with that image and caption ("1 of 4" for the first tile).
    - Next and → advance to the next image, and from the last image they wrap to the first. Previous and ← go back.
    - Esc closes the dialog and returns focus to the tile that opened it.
    - Lint and build pass.

- [x] **2. `/gallery` page and nav update.**
  - Add `app/gallery/page.tsx` with the metadata, heading, intro, full grid, the empty-state branch, and the closing CTA.
  - Change Gallery in `lib/navigation.ts` to `/gallery`.
  - **Done when:**
    - `npm run build` lists `/gallery` as static.
    - Its HTML has the title "Gallery | Brass & Blade", one `h1`, 6 tile buttons, the header and footer, and `id="main"`.
    - The header Gallery link points to `/gallery`.
    - The grid is 2 columns on mobile and 3 from `lg`.
    - In the lightbox the counter reads "n of 6", and the caption shows the category (for example "Shop" for the interior shot).
    - Lint and build pass.

## Files / areas

- `app/gallery/page.tsx` (new).
- `components/gallery/GalleryGrid.tsx` (new, client).
- `components/home/GalleryPreview.tsx`: render `GalleryGrid` and the "View full gallery" link.
- `lib/navigation.ts`: Gallery `href`.
- `components/ui/dialog.tsx`: use as is (`Dialog`, `DialogContent`, `DialogTitle`, `DialogDescription`).

## Data / contracts

- `GalleryGrid` props: `{ images: GalleryImage[]; className?: string }`.
  - `className` styles the `<ul>` grid, so each page sets its own column count.
  - The images are passed from server pages as serializable props. The component doesn't import data modules itself.
- Lightbox state is `openIndex: number | null`. `null` means closed.
  - Next is `(i + 1) % n`.
  - Previous is `(i - 1 + n) % n`.
- The counter text is `` `${openIndex + 1} of ${images.length}` ``.
- `NAV_LINKS` Gallery `href` is `/gallery`. The homepage anchor `id="gallery"` stays.
- Route: `/gallery`, static, no params.

## Testing

- No test runner is configured, so there are no unit tests. The wrap-around index arithmetic is inline and is checked manually in the lightbox.
- No Browser tests command exists. Evidence:
  - The rendered HTML for `/` and `/gallery` from `npm run build`: tiles, labels, links, metadata.
  - Lint and build.
  - A manual dev-server check of open, prev/next, the arrow keys, wrap-around, and Esc with focus return, at 375px and 1280px.

## Notes for the AI

- Only `GalleryGrid` is a client component. The pages and `GalleryPreview` stay server components and pass `images` in.
- Use the controlled `Dialog open={openIndex !== null} onOpenChange={(open) => !open && setOpenIndex(null)}`. Handle ←/→ with `onKeyDown` on `DialogContent`.
- The lightbox image uses `next/image` with explicit `width`/`height` (for example 1200×1200) and the classes `h-auto max-h-[75vh] w-full object-contain`.
  - Set `sizes="(min-width: 1024px) 1024px, 100vw"`.
  - Local `.svg` sources are served unoptimized automatically.
- Widen `DialogContent` beyond its default `sm:max-w-sm`, for example `sm:max-w-4xl`. `cn` merges the override.
- Each tile button's image alt can be empty (`alt=""`), because the button's `aria-label` already names it. This avoids double announcement.
- The `/gallery` `<main>` needs `id="main"` and `tabIndex={-1}`, like the other pages.
- Alt and category text are author-controlled static data rendered as React text.
- Don't call `new Date()`, because `cacheComponents` is on.


<!-- blueprint:completion {"schemaVersion":2,"specBytes":7444,"specSha256":"df2f28dc806cd5957e82d1c3d7ac9fd671f5a484832647676f7aa15b7d31bca8","branch":"refs/heads/feature/gallery","head":"e9bc095f007231908b61df4cff7afe087ff294cf","baseRef":"refs/heads/main","baseCommit":"e9bc095f007231908b61df4cff7afe087ff294cf","sourceTree":"6622ce99d460b7d6fcd7cbacbec9b096d2902e75","landing":"local-merge","absentOptional":[]} -->

## Try it now

Run or do:

Run `npm run dev`, open http://localhost:3000/gallery, click the first photo, press → six times, then press Esc.

Expected:

The lightbox opens on "Skin fade with a sharp side part" with the caption "Fades · 1 of 6". Each → advances one photo. The sixth press wraps back to "1 of 6", passing "Shop · 6 of 6" (the interior shot) on the way. Esc closes the lightbox and the focus ring is back on the first photo.

This proves:

The gallery lightbox opens a photo large, moves between photos with wrap-around, and returns focus when it closes.
