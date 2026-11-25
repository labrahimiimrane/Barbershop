# Feature: Appointment Booking Form

**From build-plan:** feature 6
**Build attempt:** 1
**Branch:** feature/appointment-booking-form
**Status:** verified

## Goal

Add the `/book` booking form. Visitors choose a service and an optional barber, pick a date and a 30-minute time slot inside that day's opening hours, and enter their name and phone number. The form keeps what they type and can be preselected from `?service=<id>` and `?barber=<id>`.

Sending is not part of this feature:

- custom validation feedback comes in Feature 7;
- the WhatsApp message comes in Feature 8;
- the confirmation screen comes in Feature 9.

Until Feature 8, `/book` stays unlinked. The nav and every Book button keep opening WhatsApp, so visitors never land on a form that can't send.

## In scope

- **`/book` route** (`app/book/page.tsx`):
  - Server page shell with metadata (title "Book an Appointment | Brass & Blade"), an `h1` of "Book an Appointment", a short intro, and a note that appointments are requests the shop confirms on WhatsApp.
  - The form is a client component inside `<Suspense>`. The fallback is a skeleton card with the accessible text "Loading booking form…".
- **Fields** (native controls, each with a visible `<label htmlFor>`):
  1. **Service.** Required `<select>`. The placeholder option "Select a service" has value `""`. Each option reads `<name> · <price> · <n> min`, in `SERVICES` order.
  2. **Barber.** `<select>` defaulting to "No preference" (value `""`), then each barber by name.
  3. **Date.** Required `<input type="date">`. `min` is today's local date, set on the client after mount.
  4. **Time.** Required `<select>`. It lists the 30-minute slots for the chosen date with the placeholder "Select a time".
     - It is disabled, with the placeholder "Choose a date first", until a date is picked.
     - For a closed day it is disabled and the helper text reads "We're closed on <Day>s. Please choose another day."
     - When today is chosen, slots at or before the current time are dropped.
     - If today has no slots left, the helper reads "No times left today. Please choose another day."
  5. **Name.** Required text input with `autoComplete="name"`.
  6. **Phone.** Required `<input type="tel">` with `autoComplete="tel"`. Its helper text reads "We'll use this number on WhatsApp."
- **Preselection from the query string:**
  - `?service=<id>` selects that service when the id exists in `SERVICES`. Otherwise the param is ignored.
  - `?barber=<id>` selects that barber when the id exists in `BARBERS`. Otherwise the default "No preference" stays.
  - Read the params with `useSearchParams` inside the Suspense boundary.
- **Form state.** One controlled `BookingRequest` state object. Changing the date clears the selected time when it isn't a valid slot for the new date.
- **Temporary submit behaviour:**
  - The submit button reads "Continue".
  - It relies on native `required`/`min` validation only.
  - On a valid submit, `preventDefault`, keep all values, and show an `aria-live="polite"` status: "Online sending is almost ready. For now, tap below to message us on WhatsApp." The status sits next to the generic `BookingLink`.
  - Feature 8 replaces this branch.
- **Booking helpers** in `lib/booking.ts`: the `BookingRequest` type, slot generation, and query-param resolution (see Data / contracts).

## Out of scope

- Custom inline validation messages, phone-format rules, error summaries, and focus management (Feature 7). Native browser validation only for now.
- Building or opening the WhatsApp booking message (Feature 8).
- The review/confirmation step and post-send instructions (Feature 9).
- Repointing the nav, hero, service or barber Book buttons to `/book` (Feature 8, once sending works).
- Filtering slots by service duration, barber schedules, or availability checks. The plan says availability is not verified.
- Storing bookings anywhere. There is no server action, no API route, and no persistence.
- The shadcn Radix `Select`. Native selects keep native validation and mobile pickers.
- Adding a test runner.

## Build loop

- `workflow.stepReview` is `feature`. Build all steps in `/implement`, then review the finished feature as a whole.
- `workflow.checkpointCommits` is `disabled`, so there are no checkpoint commits. `/complete` creates the single feature commit on `feature/appointment-booking-form`.
- After each step, run `npm run lint` and `npm run build`. Both must pass.

## Build steps

- [x] **1. Booking helpers.**
  - Add `lib/booking.ts` with `BookingRequest`, `NO_PREFERENCE`, `getTimeSlots`, `weekdayName`, `todayIso`, and `resolveBookingParams`, as specified in Data / contracts.
  - **Done when:**
    - Lint and build pass.
    - Tracing the code against `BUSINESS.openingHours` gives these results:
      - `getTimeSlots("2026-11-27", hours)` (a Friday) returns `09:00` … `20:30` (24 slots).
      - A Monday returns `[]`.
      - With `now` on that Friday at 14:10, the first slot is `14:30`.

- [x] **2. `/book` page and form fields.**
  - Add `app/book/page.tsx` (server shell and Suspense) and `components/booking/BookingForm.tsx` (`'use client'`).
  - Build all six labelled fields, the controlled state, and the query-param preselection.
  - **Done when:**
    - `npm run build` succeeds and lists `/book`.
    - The built HTML has the title "Book an Appointment | Brass & Blade", one `h1`, and the Suspense fallback text.
    - On the dev server:
      - `/book?service=skin-fade&barber=jay-okafor` opens with Skin Fade and Jay Okafor selected.
      - `/book?service=nope` leaves Service on "Select a service" and Barber on "No preference".
      - Every field has a clickable label that focuses its control.
    - Lint passes.

- [x] **3. Date/time slots and temporary submit.**
  - Wire the date `min` (set after mount) and slot generation into the time select, including the disabled, closed-day and no-times-left states.
  - Clear an invalid time when the date changes.
  - Add the temporary submit status with `BookingLink`.
  - **Done when:**
    - Picking a Friday lists 09:00–20:30 in 30-minute steps.
    - Picking a Monday disables Time and shows "We're closed on Mondays. Please choose another day."
    - Past dates can't be picked.
    - Submitting with an empty required field shows the browser's native message.
    - Submitting a complete form keeps the values and shows the polite status plus the WhatsApp button.
    - Lint and build pass.

## Files / areas

- `app/book/page.tsx` (new).
- `components/booking/BookingForm.tsx` (new, client).
- `lib/booking.ts` (new).
- Reuse as is:
  - `components/ui/input.tsx`, `components/ui/label.tsx` and `components/ui/button.tsx`;
  - `components/site/BookingLink.tsx`;
  - `lib/data/services.ts`, `lib/data/barbers.ts` and `lib/data/business.ts`;
  - `lib/format.ts` (`formatPrice`).
- Leave `lib/navigation.ts` and all existing CTAs unchanged.

## Data / contracts

- `BookingRequest` is client-only, never stored:

  ```ts
  { serviceId: string; barberId: string; date: string; time: string; customerName: string; phone: string }
  ```

  - `serviceId` is a `Service.id`, or `""` when nothing is selected.
  - `barberId` is a `Barber.id`, or `NO_PREFERENCE` (`""`).
  - `date` is ISO `YYYY-MM-DD` (the native date input's value).
  - `time` is `HH:mm`, or `""`.
  - The overview's `contact` field is realized here as `phone`, the confirmed choice (phone only). Re-run `/overview` after the plan is updated to say so.
- `weekdayName(date: string): string` parses `YYYY-MM-DD` as a local calendar date (`new Date(y, m - 1, d)`), not UTC. It returns the English day name, which matches `OpeningHours.day`.
- `getTimeSlots(date: string, hours: OpeningHours[], now?: Date): string[]`:
  - Finds the entry whose `day` equals `weekdayName(date)`.
  - Returns `[]` if no entry matches or the entry is closed.
  - Otherwise returns `HH:mm` starts from `open` in 30-minute steps, while `start < close`.
  - When `now` is given and falls on `date`, it drops slots at or before `now`.
  - `now` is the test seam; the component passes `new Date()` on the client only.
- `todayIso(now: Date): string` returns the local `YYYY-MM-DD`.
- `resolveBookingParams(params: { service?: string | null; barber?: string | null }): { serviceId: string; barberId: string }`:
  - `serviceId` is the service param when it matches a `SERVICES` id, else `""`.
  - `barberId` is the barber param when it matches a `BARBERS` id, else `NO_PREFERENCE`.
- Public URL contract for later features: `/book?service=<Service.id>&barber=<Barber.id>`. Both params are optional, and unknown values are ignored.

## Testing

- No test runner is configured (no `test` command in `AGENTS.md`), so there are no unit tests. The helpers are pure and have the `now` seam, ready for `/tests` later. The Step 1 traces are reasoning, not executed tests.
- No Browser tests command exists. Evidence:
  - the `npm run build` route list and the `/book` HTML (title, `h1`, fallback);
  - lint;
  - a manual dev-server check of the Step 2 and Step 3 behaviours at 375px and 1280px.

## Notes for the AI

- `cacheComponents` is on:
  - Don't call `new Date()` or read `searchParams` in the server page.
  - `useSearchParams` must sit inside `<Suspense>`, or the build fails.
  - Compute today and `now` in the client after mount, using `useEffect` with state, so prerender stays deterministic.
- Style the native `<select>` controls to match `Input`: the same height, border, radius, focus ring and dark background. Use `appearance-none` with a Lucide `ChevronDown` overlay.
- Link helper texts with `aria-describedby`. The closed-day and no-times-left messages live in the Time field's helper, so screen readers hear them when the field is focused.
- Give the page `<main>` `id="main"` and `tabIndex={-1}`, like the other pages.
- The input values are user-entered text rendered back only as React-controlled values. There is no HTML injection, and nothing leaves the browser in this feature.
- Keep `BookingForm` focused. If it passes about 150 lines, move a small `Field` wrapper (label, control and helper) into the same folder.
- Implementation note: on closed days and when no times are left today, Time stays enabled and offers only the placeholder option ("No times available"). Browsers skip `required` checks on disabled controls, so disabling it would let an incomplete form submit. It is disabled only before a date is chosen, and then the required Date field blocks submission.


<!-- blueprint:completion {"schemaVersion":2,"specBytes":10499,"specSha256":"206a43a27ba46c827054951531f3054dc487080c81cac0140988002c9342d8d7","branch":"refs/heads/feature/appointment-booking-form","head":"8953e88bef5d1e0d29ce8f7b9fac9614fe368fdf","baseRef":"refs/heads/main","baseCommit":"8953e88bef5d1e0d29ce8f7b9fac9614fe368fdf","sourceTree":"6e3de1b8c3fd3e1fbca7b81ee5f73e10f0a5c93e","landing":"local-merge","absentOptional":[]} -->

## Try it now

Run or do:

Run `npm run dev`, open http://localhost:3000/book?service=skin-fade&barber=jay-okafor, and pick next Monday in Date, then next Friday.

Expected:

Service shows "Skin Fade · €38.00 · 50 min" and Barber shows "Jay Okafor". For Monday, the Time list offers only "No times available" and the text under it reads "We're closed on Mondays. Please choose another day." For Friday, Time lists 09:00 through 20:30 in 30-minute steps.

This proves:

The booking form prefills from the URL and offers only time slots inside the shop's opening hours.
