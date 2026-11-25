# Feature: Homepage

**From build-plan:** feature 1
**Build attempt:** 1
**Branch:** feature/homepage
**Status:** verified

## Goal

Replace the Create Next App starter with a premium, dark-first barbershop homepage at `/`. It has these sections:

- a hero with the shop name, tagline, and primary booking CTA
- an introduction
- featured services
- a team preview
- a gallery preview
- testimonials
- opening hours and location
- a final booking CTA

All content comes from shared typed local data. Later features (3, 4, 5, 6, 8, 10, 11) reuse that data unchanged.

## In scope

- **Theme.** Dark, elegant palette with a warm gold/brass accent, set as Tailwind v4 / shadcn tokens in `app/globals.css`. Dark is the default. Strong display typography comes from one `next/font/google` display face paired with the existing Geist sans.
- **Shared content data.** Typed local data for BusinessInfo, OpeningHours, SocialLink, Service, Barber, GalleryImage, and Testimonial, using the shapes in the project overview. The placeholder fictional brand is invented here: name, tagline, description, address, hours, about 6 services, about 3 barbers, about 6 gallery items, and about 3 testimonials.
- **Styled placeholder images.** Local images in `public/images/` with final-looking paths, rendered through `next/image` with meaningful `alt` text. Real photos can replace them later with no code change.
- **WhatsApp link helper.** A small pure helper that builds a `https://wa.me/<digits>?text=<encoded>` URL. Feature 1 uses it for a plain general chat: booking CTAs open WhatsApp with a short greeting. Feature 8 extends it with booking details.
- **Homepage sections.** Built as server components, in the overview order:
  1. Hero: name, tagline, primary "Book appointment" CTA, and a hero image.
  2. Intro/about the shop and its atmosphere.
  3. Featured services: `featured: true`, showing name, short description, price, and duration.
  4. Team preview: photo, name, role, and specialties.
  5. Gallery preview: grid of featured images, no lightbox.
  6. Testimonials: name, text, optional rating shown as stars with an accessible text equivalent.
  7. Opening hours and address, with a "View on map" Google Maps link.
  8. Final booking CTA.
- **Responsive basics.** Sections are responsive at mobile (375px), tablet (768px), and desktop (1280px) widths: one column on mobile, grids on larger screens.
- **Basic accessibility.** Semantic `<main>`/`<section>` landmarks with headings, one `h1`, a logical heading order, visible focus styles on links/buttons, and sufficient contrast for gold on dark.
- **Root metadata.** Replace the "Create Next App" title and description in `app/layout.tsx` with the shop name and a one-line description.

## Out of scope

- Header/navigation, mobile menu, and footer (Feature 2).
- Full services page, team page, gallery page and lightbox, contact section, and map embed (Features 3, 4, 5, 11).
- `/book` route, booking form, validation, booking-detail WhatsApp messages, and the confirmation step (Features 6-9). CTAs must not link to `/book` yet.
- Per-service and per-barber booking actions (Features 3/4).
- Env var for the WhatsApp number (decided with Feature 8). The number lives in business data for now.
- Open Graph/social metadata and SEO structure beyond the root title and description (Feature 12).
- Animations beyond simple CSS hover/transition states (Feature 14), and deep responsive or performance tuning (Features 13, 15).
- Real or downloaded photography.
- Adding a test runner.

## Build loop

- `workflow.stepReview` is `feature`. Build all steps in `/implement`, then review the finished feature as a whole.
- `workflow.checkpointCommits` is `disabled`. No checkpoint commits. `/complete` creates the single feature commit on `feature/homepage`.
- After each step, run `npm run lint` and `npm run build`. Both must pass before moving on.

## Build steps

- [x] **1. Theme and root layout.**
  - Set dark-first tokens in `app/globals.css`: near-black background, warm off-white foreground, gold/brass `--primary` and `--ring`, muted surfaces for cards.
  - Apply the `dark` class on `<html>`. Add a display font variable and map `--font-heading` to it.
  - Update the root `metadata` title and description.
  - Replace `app/page.tsx` with a minimal placeholder `<main>` so the starter markup and its `next.svg`/`vercel.svg` usage are gone.
  - **Done when:** `/` renders on a dark background with the gold accent visible on a sample heading or button, the tab title shows the shop name, and lint and build pass.

- [x] **2. Content types, data, placeholders, and WhatsApp helper.**
  - Add the types and data modules, the placeholder images in `public/images/`, and `lib/whatsapp.ts`.
  - Give every service, barber, gallery image, and testimonial a stable unique `id`. Use a slug for services and barbers.
  - Mark 3-4 services and 4-6 gallery images `featured`.
  - **Done when:** data modules type-check under strict mode with no `any`, every image path in the data resolves to a file in `public/`, and lint and build pass.

- [x] **3. Hero, intro, and final CTA.**
  - Build the hero, intro, and final CTA sections and compose them in `app/page.tsx`.
  - Both CTAs use the WhatsApp helper. They open in a new tab with `rel="noopener noreferrer"` and have an accessible label that says they open WhatsApp.
  - **Done when:**
    - The hero shows the name (as `h1`), tagline, hero image, and CTA.
    - Clicking the CTA opens a `wa.me` URL with the business number and an encoded greeting.
    - The layout reads well at 375, 768, and 1280px.
    - Lint and build pass.

- [x] **4. Featured services and team preview.**
  - Featured services are cards showing name, description, formatted price, and duration in minutes.
  - The team preview shows cards with photo, name, role, and specialties.
  - **Done when:** only `featured` services appear, all barbers appear with images and alt text, the grids collapse to one column on mobile, and lint and build pass.

- [x] **5. Gallery preview, testimonials, and hours and location.**
  - The gallery preview is a responsive grid of featured images.
  - Testimonials show name, text, and an optional star rating. The stars are `aria-hidden` and paired with sr-only text such as "Rated 5 out of 5".
  - Hours and location list every opening-hours entry, with closed days shown as "Closed", and the address. "View on map" is an external link to a Google Maps search URL built from the address.
  - **Done when:** all eight sections render in order at `/`, a testimonial without a rating renders without stars, keyboard Tab reaches every link with a visible focus ring, and lint and build pass.

## Files / areas

The repo has no `src/` folder (`app/`, `components/`, and `lib/` sit at the root with the `@/*` alias), so new files follow that layout rather than the `src/` paths in the coding standards.

- `app/globals.css`: theme tokens.
- `app/layout.tsx`: fonts, `dark` class, metadata.
- `app/page.tsx`: homepage composition.
- `components/home/`: `Hero.tsx`, `Intro.tsx`, `FeaturedServices.tsx`, `TeamPreview.tsx`, `GalleryPreview.tsx`, `Testimonials.tsx`, `HoursLocation.tsx`, `BookingCta.tsx`. Small shared bits (for example a section heading) may go in `components/home/` or reuse `components/ui/` (`button`, `card`, `badge`, `separator`).
- `lib/data/types.ts`, `lib/data/business.ts`, `lib/data/services.ts`, `lib/data/barbers.ts`, `lib/data/gallery.ts`, `lib/data/testimonials.ts`.
- `lib/whatsapp.ts`.
- `public/images/`: placeholder images (for example `hero.svg`, `barbers/<id>.svg`, `gallery/<id>.svg`).

## Data / contracts

The shapes follow the project overview data model exactly. Later features depend on them, so lock them here.

- `BusinessInfo`: `name`, `tagline`, `description`, `address`, `mapUrl`, `phone`, `whatsappNumber`, `openingHours: OpeningHours[]`, `socialLinks: SocialLink[]`.
- `OpeningHours`: `day: string`, then either `open`/`close` (`HH:mm` strings) or `closed: true`. Model this as a discriminated union.
- `SocialLink`: `platform: string`, `url: string`.
- `Service`: `id` (slug, unique), `name`, `description`, `price: number`, `durationMinutes: number`, `featured?: boolean`.
- `Barber`: `id` (slug, unique), `name`, `role`, `bio`, `specialties: string[]`, `image: string` (path under `public/`).
- `GalleryImage`: `id`, `src`, `alt`, `category?: string`, `featured?: boolean`.
- `Testimonial`: `id`, `customerName`, `text`, `rating?: number` (integer 1-5).
- **Currency.** The plans leave currency open. Use EUR, formatted with `Intl.NumberFormat("en", { style: "currency", currency: "EUR" })`. This is a placeholder choice, kept in one formatter so it is easy to change.
- **WhatsApp number.** `whatsappNumber` holds digits only, in international format. Use a number from the UK Ofcom range reserved for drama, `447700900123`, so the placeholder can't reach a real person.
- **`buildWhatsAppUrl(number: string, message?: string): string`.**
  - Strips non-digits from `number` and returns `https://wa.me/<digits>`.
  - When `message` is non-empty, appends `?text=` plus `encodeURIComponent(message)`.
  - No other query params.
- **Map URL.** `https://www.google.com/maps/search/?api=1&query=` plus `encodeURIComponent(address)`.
- All content is author-controlled static data rendered as React text. No `dangerouslySetInnerHTML`.

## Testing

- No test runner is configured (`AGENTS.md` declares no `test` command), so there are no unit tests. Check `buildWhatsAppUrl` by inspecting the rendered `href` values in the browser or the build output.
- No Browser tests command exists. Visual evidence comes from the dev server at 375, 768, and 1280px widths, from keyboard Tab-through, and from `npm run lint` plus `npm run build`.

## Notes for the AI

- Next 16 with `cacheComponents: true`. All sections are static server components reading imported data. No `'use client'` is needed in this feature.
- `next/image` with local `.svg` placeholders: confirm in step 2 that the build serves them. Next skips optimization for `.svg` src by default. If it errors, pass `unoptimized` on those images rather than enabling `dangerouslyAllowSVG`. Always give images explicit `width`/`height` or `fill` with `sizes`. Use `priority` only on the hero image.
- Keep the shadcn token names. Change their values; don't add a parallel colour system. Check that gold-on-dark text meets WCAG AA (4.5:1 for body text).
- Empty states: if a featured list or the testimonials array is empty, omit that section instead of rendering an empty grid. No loading or error states apply, because the data is static.
- External links (`wa.me`, Google Maps) use `target="_blank" rel="noopener noreferrer"`.
- Leave unused starter SVGs in `public/` alone unless their removal is trivially safe. Don't remove the shadcn UI components.


<!-- blueprint:completion {"schemaVersion":2,"specBytes":10853,"specSha256":"bc2c07a28c622bbb6f3a29f2d4af41f66723f0780ab2caa15e44aa639530e3d4","branch":"refs/heads/feature/homepage","head":"ae84537cb39ceedbe4430ca8aa0cbcb6db9dcf38","baseRef":"refs/heads/main","baseCommit":"ae84537cb39ceedbe4430ca8aa0cbcb6db9dcf38","sourceTree":"694135cd04cbc60f2b4637fa5a37747c4df26f87","landing":"local-merge","absentOptional":[]} -->

## Try it now

Run or do:

Run `npm run dev`, open http://localhost:3000, and click **Book appointment** in the hero.

Expected:

A dark page with "Brass & Blade" in a large serif heading and gold accents, followed in order by Welcome, Popular services, Meet your barbers, Fresh from the chair, What our clients say, Hours & location, and Ready for a fresh cut?. The button opens a new tab at `wa.me/447700900123` with the text "Hi Brass & Blade, I'd like to book an appointment."

This proves:

The homepage renders its shared content data and the booking CTA builds the WhatsApp greeting link.
