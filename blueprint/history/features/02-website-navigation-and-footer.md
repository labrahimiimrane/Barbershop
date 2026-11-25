# Feature: Website Navigation and Footer

**From build-plan:** feature 2
**Build attempt:** 1
**Branch:** feature/website-navigation-and-footer
**Status:** verified

## Goal

Give every page a site header and footer, both rendered from the root layout.

- **Header:** sticky, with the brand, the main nav, and the booking CTA. On small screens the nav moves into a mobile menu.
- **Footer:** contact details, opening hours, location, and social links.

Nav links point to anchors on the existing homepage sections for now. Features 3, 4, 5 and 11 can later repoint them to full pages by editing one nav data list.

## In scope

- **Nav data.** A single typed `NAV_LINKS` list:
  - Home → `/`
  - Services → `/#services`
  - Barbers → `/#barbers`
  - Gallery → `/#gallery`
  - Contact → `/#contact`

  The "Book Appointment" CTA is the existing WhatsApp `BookingLink`, not a nav entry.
- **Section anchors.** Add `id` attributes on the homepage sections: services (`FeaturedServices`), barbers (`TeamPreview`), gallery (`GalleryPreview`), and contact (`HoursLocation`). Add a scroll offset so the sticky header doesn't cover the section heading when an anchor is followed.
- **Header (server component), rendered in `app/layout.tsx` above `{children}`:**
  - The brand name links to `/`.
  - On desktop (`md` and up), the nav links show inline inside `<nav aria-label="Main">`, followed by the `BookingLink` CTA.
  - It is sticky at the top with a solid or blurred dark background, so the content underneath stays readable.
- **Mobile menu (client component), below `md`:**
  - A menu button (Lucide `Menu` icon, `aria-label="Open menu"`) opens the existing shadcn `Sheet`.
  - The sheet has a `SheetTitle` (it may be visually hidden) for the dialog's accessible name, the same nav links, and the `BookingLink` CTA.
  - Choosing a link closes the sheet.
  - Escape and the built-in close button close it, and focus returns to the trigger. Radix provides this behaviour.
- **Skip link.** A "Skip to content" link appears first in the header and is only visible on keyboard focus. It targets `#main`. Add `id="main"` on the homepage `<main>`.
- **Footer (server component), rendered in `app/layout.tsx` below `{children}`, inside `<footer>`:**
  - Brand name and tagline.
  - Contact:
    - phone as a `tel:` link (digits from `BUSINESS.phone`);
    - a "Message us on WhatsApp" link built with `buildWhatsAppUrl(BUSINESS.whatsappNumber)` (no message);
    - the address in an `<address>` element, with a "View on map" link to `BUSINESS.mapUrl`.
  - Opening hours for every `BUSINESS.openingHours` entry, with closed days shown as "Closed".
  - Social links: one text link per `BUSINESS.socialLinks` entry. The label is the platform name with a capital first letter. Lucide v1 has no brand icons.
  - A copyright line: `© Brass & Blade. All rights reserved.`, with the name taken from `BUSINESS.name`.
- **Shared hours formatter.** Move the "Closed" / `open – close` logic out of `HoursLocation` into `formatHours(entry)` in `lib/format.ts`, so the homepage section and the footer share it.
- **Shared booking link.** Move `BookingLink` from `components/home/` to `components/site/`, because the root-layout header now uses it. Update its homepage imports. Its behaviour is unchanged.

## Out of scope

- Separate `/services`, `/barbers`, `/gallery` and `/contact` pages (Features 3, 4, 5, 11), and the `/book` route (Feature 6).
- Active-link highlighting and scroll-spy.
- An embedded map (Feature 11).
- Smooth scrolling or other animation beyond the Sheet's built-in transition (Feature 14).
- SEO metadata changes (Feature 12).
- Social brand icons or icon packages. No new dependencies.
- Changes to the WhatsApp message content (Feature 8).

## Build loop

- `workflow.stepReview` is `feature`. Build all steps in `/implement`, then review the finished feature as a whole.
- `workflow.checkpointCommits` is `disabled`. There are no checkpoint commits. `/complete` creates the single feature commit on `feature/website-navigation-and-footer`.
- After each step, run `npm run lint` and `npm run build`. Both must pass.

## Build steps

- [x] **1. Nav data, anchors, and shared helpers.**
  - Add `lib/navigation.ts` with `NAV_LINKS`.
  - Add the section `id`s and a header-height scroll offset. Use `scroll-mt-*` on the sections or `scroll-padding-top` on `html` in `app/globals.css`.
  - Add `formatHours` to `lib/format.ts` and use it in `HoursLocation`.
  - Move `BookingLink` to `components/site/BookingLink.tsx` and update the imports in `Hero` and `BookingCta`.
  - **Done when:** the built `/` HTML contains `id="services"`, `id="barbers"`, `id="gallery"` and `id="contact"` on the matching sections. The hours section output is unchanged ("Closed" for Monday). Lint and build pass.

- [x] **2. Header with desktop nav and skip link.**
  - Add `components/site/SiteHeader.tsx` and render it in `app/layout.tsx`.
  - Add `id="main"` to the homepage `<main>`.
  - **Done when:**
    - At 1280px the header shows the brand, the five nav links, and the CTA, and it stays fixed on scroll.
    - Each nav link's `href` matches `NAV_LINKS`.
    - Pressing Tab on a fresh page load shows "Skip to content" first, and activating it moves focus into the main content.
    - Lint and build pass.

- [x] **3. Mobile menu.**
  - Add `components/site/MobileNav.tsx` (`'use client'`), built on `Sheet`, `SheetTrigger`, `SheetContent`, `SheetTitle` and `SheetClose`.
  - Show it below `md` and hide the inline nav there.
  - **Done when:**
    - At 375px only the brand and the menu button show in the header.
    - The button opens a sheet listing the five links and the CTA.
    - Tapping a link closes the sheet and navigates to the anchor.
    - Escape closes it and returns focus to the menu button.
    - Lint and build pass.

- [x] **4. Footer.**
  - Add `components/site/SiteFooter.tsx` and render it in `app/layout.tsx`.
  - **Done when:**
    - The footer shows the brand and tagline, the phone `tel:` link, the WhatsApp link (`https://wa.me/447700900123`, no `text` param), the address with the map link, all seven hours rows, the Instagram and Facebook text links, and the copyright line.
    - Columns stack on mobile and sit side by side on desktop.
    - Lint and build pass.

## Files / areas

- `app/layout.tsx`: render `SiteHeader` before `{children}` and `SiteFooter` after it.
- `app/globals.css`: scroll offset, only if you choose `scroll-padding-top`.
- `app/page.tsx`: `id="main"` on `<main>`.
- `components/site/`: `SiteHeader.tsx`, `MobileNav.tsx`, `SiteFooter.tsx`, and `BookingLink.tsx` (moved from `components/home/`).
- `components/home/`: `FeaturedServices.tsx`, `TeamPreview.tsx`, `GalleryPreview.tsx` and `HoursLocation.tsx` get section `id`s (and `scroll-mt` if chosen). `HoursLocation.tsx` uses `formatHours`. `Hero.tsx` and `BookingCta.tsx` get updated imports.
- `lib/navigation.ts` (new) and `lib/format.ts` (add `formatHours`).
- `components/ui/sheet.tsx`: use as is. Do not modify.

## Data / contracts

- `NavLink`: `{ label: string; href: string }`. Export `NAV_LINKS: NavLink[]` in the order Home, Services, Barbers, Gallery, Contact. Later features change only the `href` values.
- Anchor IDs are stable public URL fragments: `services`, `barbers`, `gallery`, `contact`. Keep them on the homepage sections even after full pages exist.
- `formatHours(entry: OpeningHours): string` returns `"Closed"` when `entry.closed`, otherwise `` `${entry.open} – ${entry.close}` `` with an en dash. This is the same output as today.
- The phone link is `tel:+` followed by the digits of `BUSINESS.phone`, giving `tel:+447700900123`.
- External links (WhatsApp, Google Maps, social) use `target="_blank" rel="noopener noreferrer"`. They also carry an accessible hint that they open in a new tab, either in sr-only text or in `aria-label`.
- No new business data fields. Everything comes from the existing `BUSINESS` object.

## Testing

- No test runner is configured, so there are no unit tests. Check `formatHours` through the unchanged rendered hours output.
- No Browser tests command exists. The evidence is:
  - rendered HTML from `npm run build` (hrefs, ids, landmarks);
  - lint and build;
  - a manual check on the dev server at 375 and 1280px of sticky behaviour, the mobile sheet open and close, the skip link, and anchor offsets.

## Notes for the AI

- `cacheComponents: true` is set. Don't call `new Date()` in server components during prerender. That's why the copyright line has no year.
- Keep `SiteHeader` and `SiteFooter` as server components. Only `MobileNav` needs `'use client'`. Pass it `NAV_LINKS` by import, not by prop drilling through client boundaries. The CTA inside the sheet can be the server-safe `BookingLink` rendered as a child of the client component.
- Wrap each sheet link in `SheetClose asChild` so the sheet closes on navigation. Same-page hash links don't unmount the layout.
- The mobile menu button needs a visible focus ring. Reuse `buttonVariants({ variant: "ghost", size: "icon" })` or `Button`.
- The header uses `<header>` and the footer `<footer>`. Footer column headings are `h2` elements with a smaller visual style, so the homepage keeps its single `h1`.
- Keep the gold-on-dark contrast from Feature 1. Footer muted text must still meet 4.5:1.


<!-- blueprint:completion {"schemaVersion":2,"specBytes":9334,"specSha256":"b2c96d53d6475d93646df647a03ede0ce838935672a5ba27df4d97ac1cbb7744","branch":"refs/heads/feature/website-navigation-and-footer","head":"1e8c638f8228cfaaf87d30ac5e5c69cb05bebb39","baseRef":"refs/heads/main","baseCommit":"1e8c638f8228cfaaf87d30ac5e5c69cb05bebb39","sourceTree":"7253d2dd477a7281a65ba70599dd7c765c473488","landing":"local-merge","absentOptional":[]} -->

## Try it now

Run or do:

Run `npm run dev` and open http://localhost:3000 at desktop width. Scroll down, then click **Gallery** in the header. Then narrow the window below 768px, open the menu icon, and tap **Contact**.

Expected:

The header stays pinned at the top while scrolling. Clicking Gallery jumps to "Fresh from the chair" with its heading fully below the header. At narrow width the header shows only "Brass & Blade" and a menu icon. The menu slides in from the right with five links and a Book appointment button, then closes on tapping Contact and the page jumps to "Hours & location". The footer at the bottom shows contact details, opening hours, Instagram and Facebook links, and the copyright line.

This proves:

The sticky header, anchor navigation, mobile menu open and close behaviour, and footer business details.
