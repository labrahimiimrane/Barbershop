# Feature: Services and Pricing

**From build-plan:** feature 3
**Build attempt:** 1
**Branch:** feature/services-and-pricing
**Status:** verified

## Goal

Add a dedicated `/services` page listing every barber service with its description, price, and estimated duration. Popular (featured) services are highlighted. Each service has its own booking action, which opens WhatsApp with that service named in the message. The homepage keeps its featured preview, adds the same per-service booking action, and links to the full page.

## In scope

- **`/services` route** (`app/services/page.tsx`, a static server component):
  - an `h1` of "Services & Pricing";
  - a short intro line;
  - one card for every entry in `SERVICES`, in data order;
  - a closing note that appointments are requested on WhatsApp and confirmed by the shop.
- **Service card**, a single shared component used on `/services` and on the homepage featured section. It shows:
  - name (as a heading);
  - description;
  - price, formatted with `formatPrice`;
  - duration as `{n} min`, with the Lucide `Clock` icon;
  - a "Popular" badge when `featured` is true, using the existing shadcn `Badge`;
  - a "Book" action.
- **Per-service booking action:**
  - Opens `buildWhatsAppUrl(BUSINESS.whatsappNumber, message)`, where the message is `Hi Brass & Blade, I'd like to book a <Service name>.` (name from `BUSINESS.name`).
  - It opens in a new tab.
  - Its accessible name includes the service, e.g. "Book Skin Fade on WhatsApp (opens in a new tab)", so the repeated buttons are distinguishable.
- **`BookingLink` extension.** Add optional `message` and `ariaLabel` props. The defaults keep today's generic greeting and label, so the hero, header, mobile menu and final CTA are unchanged.
- **Homepage featured section:**
  - switches to the shared service card, so the featured cards gain the Book action;
  - adds a "View all services" link to `/services` below the grid.
- **Nav.** Change the Services entry in `NAV_LINKS` from `/#services` to `/services`. Keep the homepage `id="services"` anchor, since it's a stable fragment.
- **Page metadata.** Export `metadata` from the `/services` page with the title "Services & Pricing | Brass & Blade" and a one-line description.
- **Empty state.** If `SERVICES` is empty, `/services` shows "Our service menu is being updated. Message us on WhatsApp for prices." with the generic `BookingLink`, in place of the grid.

## Out of scope

- `/book` route and form, and `/book?service=<id>` deep links (Feature 6).
- Booking messages that include barber, date or time (Feature 8).
- Service categories, filtering, sorting, or search.
- Changes to service data fields or values. Existing data and shapes stay as they are.
- Active nav-link highlighting.
- Open Graph and social metadata beyond the page title and description (Feature 12).
- Animations beyond the existing hover transitions (Feature 14).

## Build loop

- `workflow.stepReview` is `feature`. Build all steps in `/implement`, then review the finished feature as a whole.
- `workflow.checkpointCommits` is `disabled`, so there are no checkpoint commits. `/complete` creates the single feature commit on `feature/services-and-pricing`.
- After each step, run `npm run lint` and `npm run build`. Both must pass.

## Build steps

- [x] **1. Shared service card and booking-link props.**
  - Add `message?: string` and `ariaLabel?: string` to `components/site/BookingLink.tsx`.
  - Add `lib/whatsapp.ts` `serviceBookingMessage(service: Service): string`.
  - Add `components/services/ServiceCard.tsx`.
  - Use the card in `components/home/FeaturedServices.tsx` and add the "View all services" link there.
  - **Done when:**
    - The built `/` HTML shows the 4 featured cards, each with a "Popular" badge and a Book link whose `href` is `https://wa.me/447700900123?text=` followed by that service's encoded message.
    - Each Book link's `aria-label` names its service.
    - The hero and final CTA `href`s are unchanged.
    - A link to `/services` is present.
    - Lint and build pass.

- [x] **2. `/services` page and nav update.**
  - Add `app/services/page.tsx` with metadata, the heading, intro, the grid of all `SERVICES`, the closing note, and the empty-state branch.
  - Change the Services entry in `lib/navigation.ts` to `/services`.
  - **Done when:**
    - `npm run build` lists `/services` as a static route.
    - Its HTML has the title "Services & Pricing | Brass & Blade" and one `h1`.
    - It shows 6 service cards: 4 with "Popular" badges, 2 without.
    - The header and footer render on the page.
    - The header Services link points to `/services` on both pages.
    - The grid is one column at 375px, two from `sm`, and three from `lg`.
    - Lint and build pass.

## Files / areas

- `app/services/page.tsx` (new).
- `components/services/ServiceCard.tsx` (new).
- `components/site/BookingLink.tsx`: add the optional `message` and `ariaLabel` props.
- `components/home/FeaturedServices.tsx`: use `ServiceCard` and add the "View all services" link.
- `lib/whatsapp.ts`: add `serviceBookingMessage`.
- `lib/navigation.ts`: change the Services `href`.
- `components/ui/badge.tsx`: use as is.

## Data / contracts

- `serviceBookingMessage(service: Service): string` returns `` `Hi ${BUSINESS.name}, I'd like to book a ${service.name}.` ``. All current service names start with a consonant, so "a" reads correctly. Change the wording here only.
- `BookingLink` props are `{ className?: string; label?: string; message?: string; ariaLabel?: string }`.
  - `message` defaults to the existing greeting.
  - `ariaLabel` defaults to `` `${label} on WhatsApp (opens in a new tab)` ``.
  - The URL is always built with `buildWhatsAppUrl`.
- `ServiceCard` props are `{ service: Service; headingLevel?: "h2" | "h3" }`, defaulting to `"h3"`.
  - `/services` passes `"h2"` (cards under the page `h1`).
  - The homepage uses `"h3"` (cards under the section `h2`).
- `NAV_LINKS` Services `href` is `/services`. The homepage anchor `id="services"` stays.
- Route: `/services`, static, no params.

## Testing

- No test runner is configured, so there are no unit tests. Check `serviceBookingMessage` and the `BookingLink` defaults through the rendered `href` and `aria-label` values in the build output.
- No Browser tests command exists. The evidence is:
  - the rendered HTML for `/` and `/services` from `npm run build`;
  - lint and build;
  - a manual check on the dev server at 375 and 1280px.

## Notes for the AI

- Keep everything as server components. No `'use client'` is needed.
- Put the Book action at the card bottom (`mt-auto`), so buttons line up across a grid row. Use `BookingLink` with a compact `className` (for example `h-10 w-full`). `cn` resolves conflicting Tailwind classes, so the overrides win.
- The Badge sits beside or above the name. Gold-on-dark contrast must stay at least 4.5:1.
- All service text is author-controlled static data rendered as React text. No `dangerouslySetInnerHTML`.
- Don't call `new Date()` (because `cacheComponents` is on).
- The `/services` page's `<main>` needs `id="main"` and `tabIndex={-1}` so the header's skip link works there too.


<!-- blueprint:completion {"schemaVersion":2,"specBytes":7175,"specSha256":"602dc8aaf93aaf00d8943a767563f7adb9e7fa067b1f89a5e7deeea4746cec59","branch":"refs/heads/feature/services-and-pricing","head":"a58e90b8c2f60df22d4aa45725b1798f75a5a5cb","baseRef":"refs/heads/main","baseCommit":"a58e90b8c2f60df22d4aa45725b1798f75a5a5cb","sourceTree":"05eac280788ca74ed09b33cf289dc1b1fbdaf1a9","landing":"local-merge","absentOptional":[]} -->

## Try it now

Run or do:

Run `npm run dev`, open http://localhost:3000/services, and click **Book** on the Skin Fade card.

Expected:

The page title reads "Services & Pricing | Brass & Blade" and the page shows 6 service cards, with Signature Cut, Skin Fade, Beard Sculpt and Hot Towel Shave marked "Popular". Clicking Book opens a new tab at `wa.me/447700900123` with the text "Hi Brass & Blade, I'd like to book a Skin Fade."

This proves:

The services page lists every service with its price and duration, and each Book button sends a WhatsApp message for that service.
