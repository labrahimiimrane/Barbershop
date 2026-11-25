# Feature: WhatsApp Booking Integration

**From build-plan:** feature 8
**Build attempt:** 1
**Branch:** feature/whatsapp-booking-integration
**Status:** verified

## Goal

Make `/book` actually send. A valid form builds a pre-filled WhatsApp message with the appointment details and opens the shop's WhatsApp chat.

With sending in place, every Book button on the site leads to the booking form:

- Service and barber cards prefill it.
- Direct WhatsApp chat remains for general questions: the footer link and the "being updated" empty states.

The shop's WhatsApp number can come from the `NEXT_PUBLIC_WHATSAPP_NUMBER` env var, falling back to the business data file.

## In scope

- **Configurable number.**
  - `WHATSAPP_NUMBER` in `lib/whatsapp.ts` is `process.env.NEXT_PUBLIC_WHATSAPP_NUMBER` when it contains 7–15 digits after stripping non-digits.
  - Otherwise it is `BUSINESS.whatsappNumber`.
  - Every `wa.me` link uses it.
  - Document the variable in a short "Configuration" section of `README.md`.
- **Booking message.** `buildBookingMessage(request: BookingRequest): string` in `lib/booking.ts` builds the exact text in Data / contracts. It is only called for a request where `validateBooking` returns `{}`.
- **Sending from `/book`.** On a valid Continue:
  - Build `buildWhatsAppUrl(WHATSAPP_NUMBER, buildBookingMessage(request))`.
  - Call `window.open(url, "_blank", "noopener,noreferrer")` synchronously in the submit handler, so popup blockers treat it as user-initiated.
  - Replace the temporary Feature 6 status with a `aria-live="polite"` status: "WhatsApp should open with your booking details. Send the message there to request your appointment." Under it, add an "Open WhatsApp" link to the same URL (new tab, labelled as such) for blocked popups or desktop browsers without WhatsApp.
  - Keep the form values. Editing any field hides the status until the next valid submit.
- **Book buttons lead to the form.** `BookingLink` becomes an internal `next/link` to `/book`, and it keeps its button styling.
  - Its new props are `service?`, `barber?`, `label`, `ariaLabel` and `className`.
  - It builds its `href` with `bookingHref({ service, barber })`.
  - The 9 existing Book usages become:
    - Hero, header (desktop), mobile menu, homepage final CTA, and gallery CTA → `/book`.
    - Service cards → `/book?service=<id>`, with aria-label "Book <Service>".
    - Barber cards → `/book?barber=<id>`, with aria-label "Book with <Barber>".
  - They no longer open a new tab, so the "(opens in a new tab)" wording is dropped from their labels.
- **General WhatsApp chat.** Add a new `WhatsAppChatLink` component: a button-styled external link to `buildWhatsAppUrl(WHATSAPP_NUMBER)` with no message, the label "Message us on WhatsApp", and a new-tab hint.
  - It replaces `BookingLink` in the empty states of `/services` and `/barbers`.
  - The footer "Message us on WhatsApp" link switches to `WHATSAPP_NUMBER`.
  - The temporary Feature 6 status on `/book` is removed as part of the sending change.
- **Cleanup.** Remove the now-unused `serviceBookingMessage` and `barberBookingMessage`.

## Out of scope

- The review/confirmation step before sending and the richer post-send instructions (Feature 9). Feature 8 sends directly on a valid Continue.
- Storing or logging bookings. Nothing is sent to this site's server, and the only destination is the user-opened WhatsApp link.
- WhatsApp Business API or any server integration.
- Detecting whether WhatsApp is installed.
- Changing the Contact or Home nav entries. The nav keeps its five links, and the header CTA is the "Book appointment" button.
- Adding a test runner.

## Build loop

- `workflow.stepReview` is `feature`. Build all steps in `/implement`, then review the finished feature as a whole.
- `workflow.checkpointCommits` is `disabled`, so there are no checkpoint commits. `/complete` creates the single feature commit on `feature/whatsapp-booking-integration`.
- After each step, run `npm run lint` and `npm run build`. Both must pass.
- **Sensitive change.** This is the first feature that sends personal data (the customer's name and phone) out of the browser, to WhatsApp, through a user-initiated link. That is an external side effect with personal data, so `qualityGates.regular.independentReview: "when-sensitive"` selects independent review in `/implement`. That review needs a checkpoint commit, and the user approves it then.

## Build steps

- [x] **1. Number config and message builder.**
  - Add `WHATSAPP_NUMBER` to `lib/whatsapp.ts`.
  - Add `buildBookingMessage`, `formatBookingDate` and `bookingHref` to `lib/booking.ts`.
  - Add the README "Configuration" note.
  - **Done when:**
    - Lint and build pass.
    - A scratch run of the real modules (outside the repo, like Features 6–7) shows:
      - `buildBookingMessage` for Skin Fade, Jay Okafor, `2026-11-27`, `14:30`, "  Sam  " and "07700 900123" returns exactly the template, with "Sam" trimmed and the date "Friday, 27 November 2026".
      - With "No preference" it prints `Barber: No preference`.
      - `bookingHref({ service: "skin-fade" })` returns `/book?service=skin-fade`.
      - `bookingHref({})` returns `/book`.
      - `WHATSAPP_NUMBER` is `447700900123` with the env var unset or set to `abc`, and `15551234567` with it set to `+1 555 123 4567`.

- [x] **2. Send from `/book`.**
  - In `components/booking/BookingForm.tsx`, replace the temporary success branch with `window.open` and the sent status with its "Open WhatsApp" fallback link.
  - **Done when:**
    - Lint and build pass.
    - On the dev server, submitting a valid form opens a new tab at `https://wa.me/447700900123?text=…`, and the decoded text equals the template for the entered values.
    - The status and the "Open WhatsApp" link appear and point to the same URL.
    - Editing a field hides the status.
    - An invalid submit still shows Feature 7's errors and opens nothing.

- [x] **3. Book buttons → `/book`, general chat stays WhatsApp.**
  - Refactor `components/site/BookingLink.tsx` to the internal link.
  - Add `components/site/WhatsAppChatLink.tsx`.
  - Update `ServiceCard`, `BarberCard`, the `/services` and `/barbers` empty states, and `SiteFooter`.
  - Remove the unused message helpers.
  - **Done when:**
    - The built HTML of `/` has no `wa.me` link with a `text=` param. Its booking buttons point to `/book`, `/book?service=<id>` (4 featured) and `/book?barber=<id>` (3).
    - `/services` has 6 `/book?service=` links.
    - `/barbers` has 3 `/book?barber=` links.
    - The footer WhatsApp link on every page is `https://wa.me/447700900123`, with no text.
    - `grep` finds no remaining `serviceBookingMessage` or `barberBookingMessage`.
    - Lint and build pass.

- [x] **4. Review repairs (F-01, F-02).**
  - Wrap the mobile-menu Book CTA in `SheetClose asChild` in `components/site/MobileNav.tsx`, so tapping it closes the sheet when it navigates to `/book` (F-01).
  - Correct the `formatBookingDate` comment example to "Friday, 27 November 2026" (F-02).
  - **Done when:**
    - Lint and build pass.
    - The mobile-menu CTA is rendered inside `SheetClose`.
    - F-01 and F-02 are marked `fixed` in the findings ledger, ready for re-review.

## Files / areas

- `lib/whatsapp.ts`: add `WHATSAPP_NUMBER`, remove the two message helpers, keep `buildWhatsAppUrl`.
- `lib/booking.ts`: add `buildBookingMessage`, `formatBookingDate` and `bookingHref`.
- `components/booking/BookingForm.tsx`: the send step and the sent status.
- `components/site/BookingLink.tsx`: becomes an internal link.
- `components/site/WhatsAppChatLink.tsx` (new).
- `components/site/SiteFooter.tsx`: use `WHATSAPP_NUMBER`.
- `components/services/ServiceCard.tsx`, `components/barbers/BarberCard.tsx`: prefilling links.
- `app/services/page.tsx`, `app/barbers/page.tsx`: empty states use `WhatsAppChatLink`.
- `README.md`: the Configuration note.
- The `Hero`, `BookingCta`, `SiteHeader` and `app/gallery/page.tsx` call sites need no change, because `BookingLink` defaults to `/book`.

## Data / contracts

- `NEXT_PUBLIC_WHATSAPP_NUMBER` is optional and inlined at build time, so it must be referenced literally as `process.env.NEXT_PUBLIC_WHATSAPP_NUMBER`.
  - It is accepted when it has 7–15 digits after removing non-digits. Otherwise the data-file number is used.
  - The value is the shop's public contact number. It is not a secret.
- `formatBookingDate(date: string): string` returns the local date formatted with `Intl.DateTimeFormat("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" })`, for example "Friday, 27 November 2026" (the ICU output confirmed in the Step 1 scratch run, with a comma after the weekday).
- `buildBookingMessage(request)` returns these lines joined with `\n`:

  ```text
  Hi Brass & Blade, I'd like to request an appointment.

  Service: Skin Fade (€38.00, 50 min)
  Barber: Jay Okafor
  Date: Friday, 27 November 2026
  Time: 14:30
  Name: Sam
  Phone: 07700 900123

  Please let me know if this time is available. Thank you!
  ```

  - The shop name comes from `BUSINESS.name`, the price from `formatPrice`, and the duration from `durationMinutes`.
  - `Barber:` prints the barber's name, or `No preference`.
  - Name and phone are trimmed and passed through unchanged otherwise.
- The URL is `https://wa.me/<WHATSAPP_NUMBER>?text=<encodeURIComponent(message)>`. User text only ever appears URL-encoded inside the query string.
- `bookingHref({ service?, barber? }): string` returns `/book`, plus a `URLSearchParams` query containing only the provided params, in the order service then barber. These are the same params `resolveBookingParams` reads.
- `BookingLink` props are `{ service?: string; barber?: string; label?: string; ariaLabel?: string; className?: string }`.
  - `label` defaults to "Book appointment".
  - There is no `aria-label` unless `ariaLabel` is given.

## Testing

- No test runner is configured, so there are no committed tests. Step 1 evidence is a throwaway scratch run of the real `lib/booking.ts` and `lib/whatsapp.ts`, with the env var set and unset.
- No Browser tests command exists. Evidence:
  - The built HTML from `npm run build`, with link `href`s grepped on `/`, `/services`, `/barbers` and `/gallery`.
  - Lint and build.
  - A manual dev-server check of the send flow. Decode the opened URL's `text` parameter and compare it to the template.

## Notes for the AI

- `cacheComponents` is on. `WHATSAPP_NUMBER` is computed at module scope from an inlined env value, which is deterministic and safe in server and client components.
- Call `window.open` inside `handleSubmit`, after a valid result and before any `await`. Never open on an invalid submit.
- With `noopener`, `window.open` returns `null` even when it succeeds. Don't use the return value to detect a blocked popup. The fallback link is always shown.
- `BookingLink` is used inside the client `MobileNav` (as children) and in server components. As a plain `next/link`, it works in both.
- The header CTA on `/book` points to `/book` itself. That's acceptable.
- No user-entered text is rendered as HTML. It only goes into the encoded URL.


<!-- blueprint:completion {"schemaVersion":2,"specBytes":11172,"specSha256":"25e73a2e1d3bb1e1721389b64797cf3ee896577276e862b1225b244b03832360","branch":"refs/heads/feature/whatsapp-booking-integration","head":"776bf50f4612deafc6194237d353aa8d9d0eaeae","baseRef":"refs/heads/main","baseCommit":"3e6b81a7f4fa7c446397a07b400f0b5f8696a2a2","sourceTree":"5527aff0f303c8bf4a38ac60349fe2549dd2e968","landing":"local-merge","absentOptional":[]} -->

## Findings

### 8/F-01 [P1] closed - Mobile menu Book button leaves the menu sheet open after navigating to /book

**File:** components/site/SiteHeader.tsx:40 (rendered inside components/site/MobileNav.tsx:37)
**Found:** 2026-11-25 by /audit independent (scope: current; lens: quality)
**Why it matters:** This delta turns `BookingLink` from a new-tab `wa.me` link into an in-app `next/link` to `/book`. In the mobile menu it is passed as `children` and rendered at `<div className="mt-8">{children}</div>`, outside any `SheetClose`. `MobileNav` uses an uncontrolled Radix `Dialog` (`components/ui/sheet.tsx`), and `SiteHeader` lives in the persistent root layout (`app/layout.tsx:35`), so a client-side navigation does not reset its open state. Tapping "Book appointment" in the mobile menu therefore navigates to `/book` underneath while the sheet and its overlay stay open over the form. The five nav links in the same sheet are already wrapped in `<SheetClose asChild>` for exactly this reason. Before this change the CTA opened a new tab, so the open sheet was harmless. This is the main mobile booking entry point the spec routes to `/book`.
**Suggested fix:** In `MobileNav`, wrap the CTA the same way as the nav links, for example `<SheetClose asChild>{children}</SheetClose>` (`BookingLink` renders a single `Link`, so `asChild` works). An alternative is to close on pathname change. No current requirement is lost.
**Resolution:** Fixed in /implement step 4: `MobileNav` now wraps the CTA in `<SheetClose asChild>`, so tapping it closes the sheet. Lint and build pass. Re-reviewed 2026-11-25 by /audit independent Phase B (fresh subagent, target 776bf50): components/site/MobileNav.tsx:40-43 wraps `{children}` in `<SheetClose asChild>`. `SiteHeader` is a server component, so `children` arrives as the rendered `next/link` element, and `@radix-ui/react-slot` 1.5.0 unwraps lazy RSC elements before merging `onClick`/`ref` onto it, so the click closes the sheet. No new defect introduced. Closed.

### 8/F-02 [P3] closed - formatBookingDate doc comment shows the wrong example format

**File:** lib/booking.ts:154
**Found:** 2026-11-25 by /audit independent (scope: current; lens: quality)
**Why it matters:** The comment says `e.g. "Friday 27 November 2026"`, but the spec and the actual ICU output (checked with Node ICU 78.2) are "Friday, 27 November 2026", with a comma. A future editor could "fix" the output to match the comment and break the message contract.
**Suggested fix:** Change the example in the comment to "Friday, 27 November 2026".
**Resolution:** Fixed in /implement step 4: the comment example now reads "Friday, 27 November 2026". Re-reviewed 2026-11-25 by /audit independent Phase B (fresh subagent, target 776bf50): lib/booking.ts:154 comment matches the spec and the `en-GB` formatter options. Closed.

## Independent review

**Status:** passed
**Target commit:** 776bf50f4612deafc6194237d353aa8d9d0eaeae
**Base commit:** 3e6b81a7f4fa7c446397a07b400f0b5f8696a2a2
**Base ref:** main
**Spec hash:** 25e73a2e1d3bb1e1721389b64797cf3ee896577276e862b1225b244b03832360
**Prepared by:** claude
**Builder model:** claude-opus-5-5
**Requested reviewer:** claude
**Requested model:** claude-opus-5-5
**Requested execution:** automatic
**Requested at:** 2026-11-25T14:55:55Z
**Workflow:** regular
**Check required:** no
**Reviewer adapter:** claude
**Reviewer model:** claude-opus-5-5
**Reviewer context:** fresh subagent
**Actual execution:** automatic
**Reviewed at:** 2026-11-25T14:57:15Z
**Scope:** current
**Lenses:** quality, security, performance, tests
**Verdict:** passed
**Check result:** not-required

### Commands

- `git rev-parse HEAD` / `git merge-base main HEAD` / `shasum -a 256 blueprint/context/current-feature.md` / `git status --porcelain`: pass (HEAD, merge base and spec hash match the request; only `blueprint/context/review.md` differed)
- `npm run lint`: pass
- `npm run build`: pass (all 6 routes prerendered static)
- Built-HTML href grep of `/`, `/services`, `/barbers`, `/gallery` in `.next/server/app`: pass

### Evidence

- Reviewed the full `3e6b81a..776bf50` code delta (README.md, app/barbers/page.tsx, app/services/page.tsx, components/barbers/BarberCard.tsx, components/booking/BookingForm.tsx, components/services/ServiceCard.tsx, components/site/BookingLink.tsx, components/site/MobileNav.tsx, components/site/SiteFooter.tsx, components/site/WhatsAppChatLink.tsx, lib/booking.ts, lib/whatsapp.ts) against the verified spec, plus callers SiteHeader, Hero, BookingCta, app/gallery/page.tsx and the existing validation in lib/booking.ts.
- Built HTML: `/` has 4 `/book?service=`, 3 `/book?barber=`, 3 `/book` links; `/services` 6 `/book?service=`; `/barbers` 3 `/book?barber=`; every page's only `wa.me` link is `https://wa.me/447700900123` with no `text=` param. No `serviceBookingMessage` / `barberBookingMessage` remain.
- Security: user text reaches WhatsApp only through `encodeURIComponent` in the query string; it is never rendered as HTML; `window.open` uses `noopener,noreferrer`; the env number is digits-only after `replace(/\D/g, "")`, with a 7-15 digit check; nothing is sent to this site's server.
- Send flow: `window.open` is called synchronously in `handleSubmit` only after `validateBooking` returns no invalid field; every field change clears `sentUrl`; the fallback link uses the same URL and a new-tab hint.
- F-01 fix verified: SiteHeader is a server component, so MobileNav's `children` is the rendered `next/link` element, and `@radix-ui/react-slot` 1.5.0 unwraps lazy RSC elements before merging `onClick`, so `SheetClose asChild` closes the sheet.

### Findings

- F-01 [P1] closed: the mobile menu CTA is now wrapped in `SheetClose asChild`
- F-02 [P3] closed: the `formatBookingDate` comment example is corrected
- No new findings

### Remaining risk

- No unit test runner or Browser tests command is configured (out of scope per spec), so message text, number resolution and the send flow have no automated coverage.
- No Verify command is declared; this review did not run Check (not required).
- The runtime send flow (popup opening, the decoded `text` param, closing the mobile sheet on tap) was not exercised in a browser by this reviewer. It was verified by code reading and built HTML only.
- No dependency vulnerability scan was run.

## Try it now

Run or do:

Run `npm run dev`, open http://localhost:3000/services, click **Book** on Skin Fade, then fill in Barber: Jay Okafor, Date: next Friday, Time: 14:30, Name: Sam, Phone: 07700 900123, and click **Continue**.

Expected:

The form opens with Skin Fade already selected. Continue opens a new tab at `wa.me/447700900123` whose message starts "Hi Brass & Blade, I'd like to request an appointment." and lists Service: Skin Fade (€38.00, 50 min), Barber: Jay Okafor, the date, Time: 14:30, Name: Sam, Phone: 07700 900123. Back on the site, "WhatsApp should open with your booking details…" appears with an "Open WhatsApp" button.

This proves:

Booking from a service card prefills the form, and a valid form opens WhatsApp with the full appointment details.
