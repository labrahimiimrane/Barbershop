# Feature: Contact and Location Section

**From build-plan:** feature 11
**Build attempt:** 1
**Branch:** feature/contact-and-location-section
**Status:** verified

## Goal

Add a dedicated `/contact` page that brings together everything a visitor needs to reach or find the shop:

- phone;
- WhatsApp chat;
- the booking form;
- address with a map link;
- full opening hours;
- social links.

The map stays a link to Google Maps with a styled, decorative location card. Nothing from a third party loads on the page. The nav's Contact entry moves to `/contact`. The homepage keeps its hours-and-location preview and links to the full page.

## In scope

- **`/contact` route** (`app/contact/page.tsx`, a static server component):
  - metadata title "Contact & Location | Brass & Blade", with a one-line description;
  - `h1` "Contact & Location";
  - a short intro.
  - Its `<main>` has `id="main"` and `tabIndex={-1}`.
- **Get in touch card** (`h2`):
  - Phone as a `tel:` link showing `BUSINESS.phone`.
  - The general `WhatsAppChatLink`.
  - `BookingLink` ("Book appointment", to `/book`).
- **Find us card** (`h2`):
  - The address in `<address>`.
  - A decorative static location panel: a CSS-only map-style background with a centred Lucide `MapPin`, marked `aria-hidden="true"`. It contains no image or third-party request.
  - The "View on map" button: a new-tab link to `BUSINESS.mapUrl` whose accessible name mentions Google Maps and a new tab.
- **Opening hours card** (`h2`). It lists every `BUSINESS.openingHours` entry with `formatHours`, with closed days styled muted.
- **Follow us card** (`h2`). One text link per `BUSINESS.socialLinks` entry, with a new-tab hint.
- **Empty states:**
  - With no opening hours, the hours card shows "Opening hours coming soon."
  - With no social links, the Follow us card is omitted.
- **Shared pieces, so the homepage, footer, and contact page don't drift apart:**
  - `phoneHref(phone: string): string` in `lib/format.ts`, returning `tel:+<digits>`. Used by the footer and the contact page.
  - `formatPlatformName(platform: string): string` in `lib/format.ts`, which capitalizes the first letter. It replaces the footer's local `capitalize` and is used by the contact page.
  - `OpeningHoursList` in `components/site/OpeningHoursList.tsx`, the homepage section's existing `<dl>` markup lifted unchanged. Used by the homepage section and the contact page. The footer keeps its compact layout but already uses `formatHours`.
- **Nav and homepage:**
  - The `NAV_LINKS` Contact `href` becomes `/contact`.
  - The homepage `HoursLocation` section keeps `id="contact"`, switches to `OpeningHoursList`, and adds a "Contact details" link to `/contact` under "View on map".

## Out of scope

- Embedded maps or any third-party iframe, script, or image.
- A contact form, email address, or message storage. The shop is contacted only by phone and WhatsApp.
- "Open now" or today's-hours highlighting, which would need the client clock.
- Changes to the business data values.
- SEO structured data such as `LocalBusiness` JSON-LD (Feature 12).
- Adding a test runner.

## Build loop

- `workflow.stepReview` is `feature`. Build both steps in `/implement`, then review the finished feature as a whole.
- `workflow.checkpointCommits` is `disabled`, so there are no checkpoint commits. `/complete` creates the single feature commit on `feature/contact-and-location-section`.
- After each step, run `npm run lint` and `npm run build`. Both must pass.
- The page shows the shop's own public contact details only. It collects no personal data and has no new external side effect (only plain outbound links), so independent review is not expected under `when-sensitive`.

## Build steps

- [x] **1. Shared helpers and hours list (no visible change).**
  - Add `phoneHref` and `formatPlatformName` to `lib/format.ts`.
  - Add `components/site/OpeningHoursList.tsx`.
  - Use them in `SiteFooter` (`phoneHref`, `formatPlatformName`) and in `HoursLocation` (`OpeningHoursList`).
  - **Done when:**
    - Lint and build pass.
    - The built `/` HTML still has `href="tel:+447700900123"` in the footer, the "Instagram" and "Facebook" link texts, and the same 7 hours rows in the homepage section (Monday "Closed").

- [x] **2. `/contact` page, nav, and homepage link.**
  - Add `app/contact/page.tsx` with the four cards and the empty-state branches.
  - Change the Contact entry in `lib/navigation.ts`.
  - Add the "Contact details" link in `HoursLocation`.
  - **Done when:**
    - `npm run build` lists `/contact` as static.
    - Its HTML has:
      - the title "Contact & Location | Brass & Blade";
      - one `h1` and four `h2`s (Get in touch, Find us, Opening hours, Follow us);
      - `tel:+447700900123`;
      - `https://wa.me/447700900123`;
      - a `/book` link;
      - the Google Maps search link;
      - 7 hours rows;
      - Instagram and Facebook links;
      - `id="main"`.
    - It loads no `iframe` and no external `<img>` or `<script>`.
    - The header Contact link points to `/contact` on every page.
    - The homepage section has a `/contact` link.
    - Lint passes.

## Files / areas

- `app/contact/page.tsx` (new).
- `components/site/OpeningHoursList.tsx` (new).
- `lib/format.ts`: add `phoneHref` and `formatPlatformName`.
- `components/site/SiteFooter.tsx`: use the shared helpers and remove the local `capitalize`.
- `components/home/HoursLocation.tsx`: use `OpeningHoursList` and add the "Contact details" link.
- `lib/navigation.ts`: the Contact `href`.
- Reuse as-is: `components/site/WhatsAppChatLink.tsx`, `components/site/BookingLink.tsx`, `lib/data/business.ts`, `components/ui/button.tsx`.

## Data / contracts

- `phoneHref("+44 7700 900123")` returns `"tel:+447700900123"`. It strips non-digits and prefixes `tel:+`.
- `formatPlatformName("instagram")` returns `"Instagram"`. Empty input returns `""`.
- `OpeningHoursList` props: `{ hours: OpeningHours[] }`. It renders the existing `<dl>` (day as `<dt>`, `formatHours` as `<dd>`, closed days `text-muted-foreground`).
- The `NAV_LINKS` Contact `href` is `/contact`. The homepage anchor `id="contact"` stays.
- Route: `/contact`, static, no params.

## Testing

- No test runner is configured, so there are no committed tests. `phoneHref` and `formatPlatformName` are trivial pure helpers. They're checked through the rendered `href` and link text in the build output.
- No Browser tests command exists. Evidence comes from lint, build, the built `/` and `/contact` HTML grepped for links, headings and iframes, and a manual dev-server check at 375 and 1280px.

## Notes for the AI

- Lay out `/contact` as a 2-column grid from `md`: Get in touch and Find us in the first row, Opening hours and Follow us in the second. It's 1 column on mobile.
- Build the decorative map panel with Tailwind only, for example a dark card with a subtle repeating-linear-gradient grid or concentric rings and the gold `MapPin`. Keep it `aria-hidden` and without text, because the address and button carry the information.
- Keep every component a server component.
- All values come from `BUSINESS` and are rendered as React text.
- Don't call `new Date()` (`cacheComponents`).


<!-- blueprint:completion {"schemaVersion":2,"specBytes":7188,"specSha256":"2a9667f807fc1f6b55b71dcbfd02d1156973160eea67ae9b792d8243b61dbc66","branch":"refs/heads/feature/contact-and-location-section","head":"4e85b86b739bddaac7a10efa064e8b572308b2dd","baseRef":"refs/heads/main","baseCommit":"4e85b86b739bddaac7a10efa064e8b572308b2dd","sourceTree":"2b786dc964eaa59360cea3470f8981617e3f80e2","landing":"local-merge","absentOptional":[]} -->

## Try it now

Run or do:

Run `npm run dev`, open http://localhost:3000, click **Contact** in the header, then click **View on map**.

Expected:

`/contact` opens with "Contact & Location" and four cards: Get in touch (+44 7700 900123, Book appointment, Message us on WhatsApp), Find us (24 Foundry Lane, Old Town, a gold map-pin card), Opening hours (Monday "Closed"), and Follow us (Instagram, Facebook). View on map opens a new tab with a Google Maps search for "24 Foundry Lane, Old Town".

This proves:

The Contact nav link goes to the new page, which brings the phone, WhatsApp, booking, address, map link, hours and social links together.
