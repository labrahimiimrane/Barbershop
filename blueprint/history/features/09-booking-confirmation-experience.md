# Feature: Booking Confirmation Experience

**From build-plan:** feature 9
**Build attempt:** 1
**Branch:** feature/booking-confirmation-experience
**Status:** verified

## Goal

Finish the `/book` flow in three stages:

1. **Form.** A valid Continue no longer opens WhatsApp immediately. It shows a review of the request, with "Edit details" and "Send on WhatsApp" actions.
2. **Review.** Send opens WhatsApp with the pre-filled message, as in Feature 8, and replaces the form with a confirmation screen.
3. **Sent.** The confirmation screen explains the remaining steps: send the message in WhatsApp, wait for the shop's reply, and know that the appointment isn't booked until the shop confirms it.

This covers the plan's "confirmation step before submitting" and build item 9's "instructions after opening WhatsApp".

## In scope

- **Three-stage flow** in `BookingForm`, using `step: "form" | "review" | "sent"`, which starts at `"form"`.
  - **form → review:** Continue with no errors from `validateBooking` moves to `"review"`. Focus moves to the review heading. An invalid Continue keeps Feature 7's behaviour (inline errors, summary, focus on the first invalid field).
  - **review → form:** "Edit details" returns to the form. All values are kept, and focus moves to the Service select.
  - **review → sent:** "Send on WhatsApp" re-runs `validateBooking(request, new Date())`.
    - If the request is still valid: call `window.open(buildWhatsAppUrl(WHATSAPP_NUMBER, buildBookingMessage(request)), "_blank", "noopener,noreferrer")` synchronously in the click handler, store the URL, move to `"sent"`, and focus the confirmation heading.
    - If it became invalid (for example, the chosen slot passed while reviewing): return to `"form"` with errors shown and focus on the first invalid field.
- **Review panel** (`BookingReview`):
  - The heading "Review your request".
  - The request summary.
  - The note "Sending opens WhatsApp with these details. We'll confirm your appointment there."
  - The buttons "Edit details" (outline) and "Send on WhatsApp" (primary, with the Lucide `MessageCircle` icon). The Send button's accessible name says it opens WhatsApp in a new tab.
- **Confirmation screen** (`BookingSent`), which replaces the form:
  - The heading "Your request is ready to send".
  - The lead text "WhatsApp should have opened with your booking details."
  - An ordered list of next steps:
    1. "Send the message in WhatsApp. Your request isn't sent until you do."
    2. "We'll check availability and reply on WhatsApp to confirm your time."
    3. "Your appointment is only booked once we confirm it."
  - The request summary.
  - Actions:
    - "Open WhatsApp again": a new-tab link to the stored URL, which also covers blocked popups.
    - "Make another booking": reset to an empty form (all fields cleared, barber "No preference", errors hidden), move to `"form"`, and focus Service.
    - A "Back to home" link to `/`.
- **Request summary** (`BookingSummary`), one shared `<dl>` used by the review panel and the confirmation screen:
  - Service: `<name> · <price> · <n> min`
  - Barber: name, or "No preference"
  - Date: `formatBookingDate`
  - Time
  - Name: trimmed
  - Phone: trimmed
- **Remove the Feature 8 inline "sent" status and fallback link from the form.** The confirmation screen replaces them.

## Out of scope

- Persisting the flow stage across reloads or browser back/forward. The state is in-memory, and leaving `/book` resets it.
- Detecting whether the WhatsApp message was actually sent. No server, storage, or analytics.
- Email or SMS confirmations, calendar files, and booking IDs (non-requirements in the plan).
- Changing the message template, the validation rules, the URL params, or the CTA destinations.
- Adding a test runner.

## Build loop

- `workflow.stepReview` is `feature`. Build all steps in `/implement`, then review the finished feature as a whole.
- `workflow.checkpointCommits` is `disabled`, so there are no step checkpoints. `/complete` creates the single feature commit on `feature/booking-confirmation-experience`.
- After each step, run `npm run lint` and `npm run build`. Both must pass.
- **Sensitive change.** This feature rewires the step that sends personal data (name and phone) to WhatsApp, and displays that data back on screen. Under `qualityGates.regular.independentReview: "when-sensitive"`, expect independent review in `/implement`. It needs a review checkpoint approved by the user at that point, as in Feature 8.

## Build steps

- [x] **1. Summary and review step.**
  - Add `components/booking/BookingSummary.tsx` and `components/booking/BookingReview.tsx`.
  - In `BookingForm`, add `step` and the form → review and review → form transitions.
  - Move the `window.open` call from the form submit to the review's Send handler, with revalidation. Keep the Feature 8 sent status visible under the review for now, so sending keeps working until Step 2.
  - **Done when:**
    - Lint and build pass.
    - On the dev server, a valid Continue shows "Review your request" with all six summary rows, matching the entered values (name and phone trimmed). Focus is on the review heading.
    - No WhatsApp tab opens on Continue.
    - "Edit details" returns to the filled form, with focus on Service.
    - "Send on WhatsApp" opens the `wa.me` tab with the Feature 8 message.
    - An invalid Continue still shows Feature 7's errors.

- [x] **2. Confirmation screen and reset.**
  - Add `components/booking/BookingSent.tsx`.
  - Make Send move to `"sent"` and render the confirmation screen in place of the form.
  - Wire "Open WhatsApp again", "Make another booking" (full reset) and "Back to home".
  - Remove the Feature 8 inline status from the form.
  - **Done when:**
    - Lint and build pass.
    - After Send, the form is gone and "Your request is ready to send" shows the three numbered steps and the summary, with focus on the heading.
    - "Open WhatsApp again" has the same URL as the opened tab.
    - "Make another booking" shows an empty form, with barber "No preference", no errors, and focus on Service.
    - No leftover Feature 8 status text remains in the form.

## Files / areas

- `components/booking/BookingForm.tsx`: the step state, the transitions, the Send handler, and removing the old status.
- New files in `components/booking/`: `BookingSummary.tsx`, `BookingReview.tsx`, `BookingSent.tsx`.
- Reuse as-is:
  - `lib/booking.ts`: `validateBooking`, `buildBookingMessage`, `formatBookingDate`, `BOOKING_FIELD_ORDER`, `NO_PREFERENCE`.
  - `lib/whatsapp.ts`: `buildWhatsAppUrl`, `WHATSAPP_NUMBER`.
  - `lib/format.ts`.
  - `components/ui/button.tsx`.
- No page, route, data, or CTA changes.

## Data / contracts

- `type BookingStep = "form" | "review" | "sent"`. It is local component state, not in the URL and not persisted.
- `BookingSummary` props: `{ request: BookingRequest }`. It looks up the service and barber by id from `SERVICES` and `BARBERS`. It renders only for requests that passed `validateBooking`.
- `BookingReview` props: `{ request: BookingRequest; onEdit: () => void; onSend: () => void; headingRef: Ref<HTMLHeadingElement> }`.
- `BookingSent` props: `{ request: BookingRequest; whatsappUrl: string; onReset: () => void; headingRef: Ref<HTMLHeadingElement> }`.
- The headings that receive focus have `tabIndex={-1}`. Focus moves after the step change renders, for example with a `useEffect` keyed on `step`, or with `requestAnimationFrame` after `setStep`.
- The WhatsApp URL and message are unchanged from Feature 8: `https://wa.me/<WHATSAPP_NUMBER>?text=<encodeURIComponent(buildBookingMessage(request))>`.

## Testing

- No test runner is configured, so there are no committed tests. The new logic is UI state transitions, verified manually.
- No Browser tests command exists. Evidence comes from lint, build, and a manual dev-server walk-through at 375 and 1280px:
  1. form → review → edit → review → send → sent → make another booking;
  2. a stale-slot case: choose today's next slot, wait until it passes while on review, then Send. The form returns with the "no longer available" error.

## Notes for the AI

- Keep `window.open` synchronous inside the Send click handler, with no `await` before it, so popup blockers allow it. Never open WhatsApp on Continue or on an invalid Send.
- Customer name and phone are rendered only as React text in the summary. Never use `dangerouslySetInnerHTML`.
- Wrap the review and confirmation in their own `<section aria-labelledby>`, with `h2` headings (the page `h1` stays "Book an Appointment").
- Lift the form JSX into a small `BookingFields` sub-render inside `BookingForm`, or keep it inline. Split only if the file grows past about 260 lines. Don't change field markup, ids, or the Feature 7 aria wiring.
- `cacheComponents` is on. Nothing new runs at prerender, because all the new code is inside the client component that sits behind the existing Suspense boundary.


<!-- blueprint:completion {"schemaVersion":2,"specBytes":8979,"specSha256":"390364af28c22e087c3865190d6a16337ae483d6890d17e61f511b9ca73f18e4","branch":"refs/heads/feature/booking-confirmation-experience","head":"6b330d7121cc2bea4bb50855a44d24ff48be88be","baseRef":"refs/heads/main","baseCommit":"9471324aa8c8e631d7b4d261012d065211b610a2","sourceTree":"35a1ccabfb1b11889540d8979002de4fb9e75738","landing":"local-merge","absentOptional":[]} -->

## Independent review

**Status:** passed
**Target commit:** 6b330d7121cc2bea4bb50855a44d24ff48be88be
**Base commit:** 9471324aa8c8e631d7b4d261012d065211b610a2
**Base ref:** main
**Spec hash:** 390364af28c22e087c3865190d6a16337ae483d6890d17e61f511b9ca73f18e4
**Prepared by:** claude
**Builder model:** claude-opus-5-5
**Requested reviewer:** claude
**Requested model:** claude-opus-5-5
**Requested execution:** automatic
**Requested at:** 2026-11-25T15:15:26Z
**Workflow:** regular
**Check required:** no
**Reviewer adapter:** claude
**Reviewer model:** claude-opus-5-5
**Reviewer context:** fresh subagent
**Actual execution:** automatic
**Reviewed at:** 2026-11-25T15:16:32Z
**Scope:** current
**Lenses:** quality, security, performance, tests
**Verdict:** passed
**Check result:** not-required

### Commands

- `npm run lint`: pass (exit 0, no warnings)
- `npm run build`: pass (compiled, TypeScript clean, all 6 routes prerendered static including `/book`)
- `git rev-parse HEAD`, `git merge-base main HEAD`, `shasum -a 256 blueprint/context/current-feature.md`, `git status --porcelain --untracked-files=all`: pass (HEAD, merge base, and spec hash match the request; only `blueprint/context/review.md` modified; spec is tracked, no snapshot needed)

### Evidence

- Delta reviewed in full: `components/booking/BookingForm.tsx` (final version, 292 lines), new `BookingReview.tsx`, `BookingSent.tsx`, `BookingSummary.tsx`, and the spec; imports followed into `lib/booking.ts`, `lib/whatsapp.ts`, `components/booking/ErrorSummary.tsx`, `components/booking/Field.tsx` usage, and `app/book/page.tsx`.
- State machine: `step` is local `"form" | "review" | "sent"` starting at `"form"`. A valid Continue goes to review, and an invalid one keeps the Feature 7 path (showErrors, focus on the first invalid field in `BOOKING_FIELD_ORDER`, done directly because the step does not change). Edit goes to the form with focus on `service`. Send re-runs `validateBooking(request, new Date())`. If invalid, it returns to the form with errors and queued focus on the first invalid field; if valid, it opens WhatsApp, stores the URL and moves to sent. Reset sets `EMPTY_REQUEST` (barber `NO_PREFERENCE`), hides errors, clears the URL and focuses Service (BookingForm.tsx:105-154).
- Focus: `pendingFocus` ref is consumed by a `useEffect` keyed on `step` that runs after commit, so target headings/controls exist. Every queued focus is paired with a real step change. Headings have `tabIndex={-1}`.
- `window.open(url, "_blank", "noopener,noreferrer")` is called synchronously in the Send click handler with no await before it (BookingForm.tsx:142). It is never called on Continue or on an invalid Send.
- URL is unchanged from Feature 8: `buildWhatsAppUrl` strips the number to digits and uses `encodeURIComponent` on `buildBookingMessage(request)`. The re-open link uses the same stored URL with `rel="noopener noreferrer"`.
- Security: name and phone render only as React text in `<dd>` (BookingSummary.tsx:24). No `dangerouslySetInnerHTML` anywhere in `app/`, `components/` or `lib/`. No new data leaves the browser beyond the Feature 8 wa.me URL.
- Accessibility: review and sent are `<section aria-labelledby>` with `h2` headings under the page `h1`. The Send accessible name "Send on WhatsApp (opens in a new tab)" contains the visible label, the re-open link has sr-only new-tab text, and icons are `aria-hidden`. Field markup, ids and the `aria()`/`describedBy` wiring are unchanged from Feature 7, and the `role="alert"` ErrorSummary still renders on the returned form.
- Spec conformance: copy, button variants, summary rows (`<name> · <price> · <n> min`, "No preference", `formatBookingDate`, time, trimmed name/phone) and the component props contracts match In scope and Data / contracts. The Feature 8 inline status and fallback link were removed. No route, data, or CTA changes.
- Performance: only trivial synchronous work per render (validation over six fields, small array lookups). No new effects beyond focus, no network.
- Tests: no test runner is configured (opt-in per coding standards), and the spec declares manual verification only.

### Findings

- None

### Remaining risk

- No test runner, Verify command, or Browser tests command is declared. The UI transitions, focus moves, popup behaviour and 375/1280px layouts are unverified at runtime in this review (no dev server was started).
- The stale-slot Send path was verified by reading the code only. It was not exercised in a browser.
- Real WhatsApp/popup-blocker behaviour across browsers is not observable locally.

## Try it now

Run or do:

Run `npm run dev`, open http://localhost:3000/book?service=skin-fade, fill in Barber: Jay Okafor, Date: next Friday, Time: 14:30, Name: Sam, Phone: 07700 900123, then click **Continue**, **Edit details**, **Continue** again, and **Send on WhatsApp**.

Expected:

Continue shows "Review your request" with six rows, starting "Skin Fade · €38.00 · 50 min" and ending "Phone 07700 900123", and no WhatsApp tab opens. Edit details brings back the form with every value still filled in. Send opens a new tab at `wa.me/447700900123` with the booking message, and the page then shows "Your request is ready to send" with three numbered steps ending "Your appointment is only booked once we confirm it.", followed by the summary and the "Open WhatsApp again", "Make another booking" and "Back to home" buttons.

This proves:

The booking flow shows a review before sending, opens WhatsApp only when you press Send, and then explains that the shop still has to confirm the appointment.
