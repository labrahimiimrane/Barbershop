# Feature: Barber Team Section

**From build-plan:** feature 4
**Build attempt:** 1
**Branch:** feature/barber-team-section
**Status:** verified

## Goal

Add a dedicated `/barbers` page showcasing every barber, following the same pattern as Feature 3's `/services`. Each profile shows:

- professional photo;
- name;
- role;
- short biography;
- specialties;
- a booking action that opens WhatsApp with that barber named.

The homepage team preview switches to the same shared card and links to the full page.

## In scope

- **`/barbers` route** (`app/barbers/page.tsx`, a static server component) with:
  - an `h1` "Meet the Barbers";
  - a short intro line;
  - one card per `BARBERS` entry, in data order;
  - a closing note that appointments are requested on WhatsApp and confirmed by the shop.
- **Barber card**, one shared component used on `/barbers` and in the homepage team preview. It shows:
  - the photo via `next/image`, at 4:5 aspect with alt `Portrait of <name>`;
  - the name as a heading;
  - the role;
  - the bio;
  - the specialties as a labelled list of pills;
  - a "Book" action at the bottom.
- **Per-barber booking action:**
  - Opens `buildWhatsAppUrl(BUSINESS.whatsappNumber, message)` in a new tab.
  - The message is `Hi Brass & Blade, I'd like to book an appointment with <Barber name>.`, with the shop name taken from `BUSINESS.name`.
  - The accessible name is `Book with <Barber name> on WhatsApp (opens in a new tab)`.
  - It reuses the existing `BookingLink` `message` and `ariaLabel` props.
- **Homepage team preview:**
  - Switches to the shared barber card, so each barber gains bio and Book.
  - Adds a "Meet the whole team" link to `/barbers` below the grid.
  - Keeps `id="barbers"`.
- **Nav.** Change the Barbers entry in `NAV_LINKS` from `/#barbers` to `/barbers`.
- **Page metadata.** Title "Our Barbers | Brass & Blade" and a one-line description.
- **Empty state.** If `BARBERS` is empty:
  - `/barbers` shows "Our team page is being updated. Message us on WhatsApp to book." with the generic `BookingLink`.
  - The homepage preview keeps returning `null`.

## Out of scope

- Per-barber detail pages or dynamic routes.
- `/book` and `/book?barber=<id>` deep links (Feature 6). Multi-field booking messages (Feature 8).
- Barber availability or schedules.
- Real photography. The existing placeholder SVGs stay.
- Changes to barber data fields or values.
- Active nav highlighting.
- Social/OG metadata beyond the title and description (Feature 12).
- New animations beyond the existing image hover scale (Feature 14).

## Build loop

- `workflow.stepReview` is `feature`: build all steps in `/implement`, then review the finished feature as a whole.
- `workflow.checkpointCommits` is `disabled`, so there are no checkpoint commits. `/complete` creates the single feature commit on `feature/barber-team-section`.
- After each step, run `npm run lint` and `npm run build`. Both must pass.

## Build steps

- [x] **1. Shared barber card and homepage preview.**
  - Add `barberBookingMessage(barber: Barber): string` to `lib/whatsapp.ts`.
  - Add `components/barbers/BarberCard.tsx`.
  - Use it in `components/home/TeamPreview.tsx` and add the "Meet the whole team" link.
  - **Done when:**
    - The built `/` HTML shows 3 barber cards, each with its photo, name, role, bio, and specialties list.
    - Each card has a Book link whose `href` is `https://wa.me/447700900123?text=` plus that barber's encoded message.
    - Each Book link's `aria-label` names the barber.
    - A link to `/barbers` is present.
    - Other booking links are unchanged.
    - Lint and build pass.

- [x] **2. `/barbers` page and nav update.**
  - Add `app/barbers/page.tsx` with the metadata, heading, intro, grid, closing note, and empty-state branch.
  - Change the Barbers entry in `lib/navigation.ts` to `/barbers`.
  - **Done when:**
    - `npm run build` lists `/barbers` as static.
    - Its HTML has the title "Our Barbers | Brass & Blade" and exactly one `h1`.
    - It renders 3 barber cards with `h2` names.
    - It includes the site header and footer, and `id="main"`.
    - The header Barbers link points to `/barbers`.
    - The grid is 1 column at 375px, 2 columns from `sm`, and 3 columns from `lg`.
    - Lint and build pass.

## Files / areas

- `app/barbers/page.tsx` (new).
- `components/barbers/BarberCard.tsx` (new).
- `components/home/TeamPreview.tsx`: use `BarberCard` and add the link.
- `lib/whatsapp.ts`: add `barberBookingMessage`.
- `lib/navigation.ts`: Barbers `href`.
- Reuse `components/site/BookingLink.tsx` as is (its `message`/`ariaLabel` props already exist).

## Data / contracts

- `barberBookingMessage(barber: Barber): string` returns `` `Hi ${BUSINESS.name}, I'd like to book an appointment with ${barber.name}.` ``.
- `BarberCard` props are `{ barber: Barber; headingLevel?: "h2" | "h3" }`, defaulting to `"h3"`. `/barbers` passes `"h2"`; the homepage uses `"h3"`.
- The specialties list keeps its `aria-label` of `<name>'s specialties`.
- The `NAV_LINKS` Barbers `href` is `/barbers`. The homepage anchor `id="barbers"` stays.
- Route: `/barbers`, static, no params.

## Testing

- No test runner is configured, so there are no unit tests. Check `barberBookingMessage` through the rendered `href` and `aria-label` values.
- No Browser tests command exists. Evidence:
  - rendered HTML for `/` and `/barbers` from `npm run build`;
  - lint and build;
  - a manual dev-server check at 375 and 1280px.

## Notes for the AI

- Everything stays a server component.
- Card layout:
  - Use a flex column with the Book button at `mt-auto`, so buttons align across a row.
  - Use `BookingLink` with `className="h-10 w-full"`.
  - Keep the existing `group-hover:scale-105` photo effect and `sizes` value.
- Photos are `fill` images inside a relative 4:5 container. Don't use `priority` here.
- Barber text is author-controlled static data rendered as React text.
- The `/barbers` `<main>` needs `id="main"` and `tabIndex={-1}`, as on `/services`.
- Don't call `new Date()`, because `cacheComponents` is on.


<!-- blueprint:completion {"schemaVersion":2,"specBytes":6067,"specSha256":"2d4da968d34df2718ade9bd41873c19dc95e7abb06174d215856abdc6a2b3539","branch":"refs/heads/feature/barber-team-section","head":"30abe92863c73547b1803a4db315376143fdad81","baseRef":"refs/heads/main","baseCommit":"30abe92863c73547b1803a4db315376143fdad81","sourceTree":"5f5fac561bdf5360fec936bd8fa33420fc1f2aea","landing":"local-merge","absentOptional":[]} -->

## Try it now

Run or do:

Run `npm run dev`, open http://localhost:3000/barbers, and click **Book** under Jay Okafor.

Expected:

The page title reads "Our Barbers | Brass & Blade" and the page shows Marco Vitale, Jay Okafor and Luca Bern, each with a photo, role, bio and specialty pills. Clicking Book opens a new tab at `wa.me/447700900123` with the text "Hi Brass & Blade, I'd like to book an appointment with Jay Okafor."

This proves:

The barbers page shows every profile, and each Book button sends a WhatsApp message naming that barber.
