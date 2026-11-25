# Feature: Booking Form Validation

**From build-plan:** feature 7
**Build attempt:** 1
**Branch:** feature/booking-form-validation
**Status:** verified

## Goal

Replace the browser's native validation bubbles on `/book` with clear, accessible inline feedback.

- Nothing shows red while someone fills the form for the first time.
- Pressing **Continue** checks every field, shows each error under its field, moves focus to the first problem, and announces a short summary.
- After that first attempt, errors update and clear live as fields are corrected.
- Phone numbers use a lenient rule: an optional leading `+`, common separators allowed, and 7–15 digits.

## In scope

- **Validation rules** as a pure `validateBooking(request, now)` in `lib/booking.ts`. It returns one message per invalid field, checked in form order:

  | Field | Condition | Message |
  |---|---|---|
  | Service | `serviceId` empty or not a `SERVICES` id | "Please choose a service." |
  | Barber | not `NO_PREFERENCE` and not a `BARBERS` id | "Please choose a barber or No preference." |
  | Date | empty or not a valid `YYYY-MM-DD` | "Please choose a date." |
  | Date | before today (local) | "Please choose today or a later date." |
  | Date | the shop is closed that weekday | "We're closed on <Day>s. Please choose another day." |
  | Time | the date has no slots left (today, after the last slot) | "No times left today. Please choose another day." |
  | Time | `time` empty | "Please choose a time." |
  | Time | `time` not in `getTimeSlots(date, hours, now)` | "That time is no longer available. Please choose another." |
  | Name | blank after trimming | "Please enter your name." |
  | Phone | blank after trimming | "Please enter your phone number." |
  | Phone | fails `isValidPhone` | "Please enter a valid phone number, e.g. 07700 900123." |

  Time is only checked when Date has no error. The Barber rule is defensive: the select can't produce an invalid value today, but a crafted state could.
- **Phone rule.** `isValidPhone(value)`:
  - Trim the value.
  - Allow one optional leading `+`.
  - Allow only digits, spaces, `-`, `.`, `(` and `)`.
  - After removing the separators, there must be 7–15 digits.
- **Form behaviour** in `BookingForm`:
  - The `<form>` gets `noValidate`. Keep the `required` attributes for their semantics.
  - Add a `showErrors` flag, `false` until the first submit.
  - On submit, compute the errors.
    - If there are any: set `showErrors`, move focus to the first invalid control in field order, and render the summary. Don't show the success status.
    - If there are none: keep the existing temporary "Online sending is almost ready…" status and the WhatsApp button. Feature 8 replaces that branch.
  - While `showErrors` is true, errors are derived from the current state on every render, so each one clears as soon as its field becomes valid. When every error is fixed, the summary disappears.
- **Field error UI.** `Field` takes an optional `error` prop. When it's set:
  - render `<p id="<id>-error">` in the destructive colour, below the control and above the helper;
  - set `aria-invalid="true"` on the control;
  - make the control's `aria-describedby` list the error id followed by the helper id, keeping only the ids that exist.
  - The existing `aria-invalid:` styles in the control class give a red border and ring.
- **Error summary.** A `role="alert"` region directly above Continue, rendered only while errors are shown. It reads "Please fix 2 fields: Date, Phone number." with the count and field labels in form order, and uses singular "field" when there's one.
- **Time slot freshness.** On submit, `now` is the current `Date`, so a slot that passed while the form was open is caught by the "no longer available" rule.

## Out of scope

- Building or opening the WhatsApp message, and repointing the CTAs to `/book` (Feature 8).
- The review/confirmation step and post-send instructions (Feature 9).
- Phone-number normalization or country detection, and name length or character rules beyond non-blank.
- Server-side validation. Nothing is sent to a server, and the WhatsApp handoff in Feature 8 is client-side.
- Toasts, modal error dialogs, and new dependencies (no form or validation library).
- Adding a test runner.

## Build loop

- `workflow.stepReview` is `feature`. Build all steps in `/implement`, then review the finished feature as a whole.
- `workflow.checkpointCommits` is `disabled`. There are no checkpoint commits. `/complete` creates the single feature commit on `feature/booking-form-validation`.
- After each step, run `npm run lint` and `npm run build`. Both must pass.

## Build steps

- [x] **1. Validation helpers.**
  - Add the `BookingErrors` type, `BOOKING_FIELD_ORDER`, `BOOKING_FIELD_LABELS`, `isValidPhone`, and `validateBooking` to `lib/booking.ts`, following the table and Data / contracts.
  - **Done when:**
    - Lint and build pass.
    - A scratch run against the real module (outside the repo, as in Feature 6) confirms each of these with `now` on Friday 2026-11-27 at 14:10:
      - an empty request returns errors for service, date, name and phone. It has no time error because date failed, and no barber error.
      - Date `2026-11-26` gives "Please choose today or a later date."
      - Monday `2026-11-30` gives "We're closed on Mondays. Please choose another day."
      - `2026-11-27` with time `14:00` gives "That time is no longer available. Please choose another."
      - The same date with time `14:30` has no time error.
      - `isValidPhone` accepts `07700 900123`, `+44 7700 900123` and `(020) 7946-0958`.
      - `isValidPhone` rejects `12345`, `07700abc`, `++44 7700 900123` and a 16-digit number.
      - A fully valid request returns `{}`.

- [x] **2. Inline errors, focus, and summary on `/book`.**
  - Add the `error` prop to `components/booking/Field.tsx`.
  - Wire `noValidate`, `showErrors`, the derived errors, focus-first-invalid, `aria-invalid`/`aria-describedby`, and the summary region into `components/booking/BookingForm.tsx`.
  - **Done when** these hold on the dev server:
    - Typing in a fresh form shows no errors.
    - Pressing Continue on an empty form shows the inline errors for Service, Date, Name and Phone, focuses the Service select, and shows "Please fix 4 fields: Service, Date, Your name, Phone number."
    - Choosing a service clears its error and the summary drops to 3.
    - Entering `12345` as the phone shows the valid-number message. Correcting it clears the message.
    - A complete, valid form shows the existing temporary status.
    - No native browser bubble appears.
    - Lint and build pass.

## Files / areas

- `lib/booking.ts`: add the validation exports. Existing exports are unchanged.
- `components/booking/Field.tsx`: add the `error` prop and the error element.
- `components/booking/BookingForm.tsx`: add `noValidate`, the error state, focus, the summary, and the per-control `aria-*` wiring.
- No other files change.

## Data / contracts

- `type BookingField = "serviceId" | "barberId" | "date" | "time" | "customerName" | "phone"`.
- `type BookingErrors = Partial<Record<BookingField, string>>`. An empty object means valid.
- `BOOKING_FIELD_ORDER: BookingField[]` is `["serviceId", "barberId", "date", "time", "customerName", "phone"]`.
- `BOOKING_FIELD_LABELS: Record<BookingField, string>` matches the visible labels: Service, Barber, Date, Time, Your name, Phone number.
- `validateBooking(request: BookingRequest, now: Date): BookingErrors` is pure. `now` is the test seam, and the form passes `new Date()` only in the browser.
- `isValidPhone(value: string): boolean` follows the rule in In scope.
- The control element ids equal the `BookingField` keys (`serviceId` maps to element `service`, `barberId` to `barber`). Keep a small field-to-element-id map in the form, so that focusing works and ids already referenced by labels stay stable.

## Testing

- No test runner is configured (`AGENTS.md` declares no `test` command), so there are no committed unit tests. Step 1's done-when uses a throwaway scratch run of the real `lib/booking.ts`. That is evidence, not a test suite, and nothing scratch is committed.
- No Browser tests command exists. The evidence for Step 2 is lint, build, and a manual dev-server check at 375 and 1280px using the scenarios in its done-when.

## Notes for the AI

- Derive the errors (`showErrors ? validateBooking(request, now ?? new Date()) : {}`) rather than storing them, so they can't go stale.
- In the submit handler, compute the errors with `new Date()`, not the mount-time `now`, then focus the control with `document.getElementById(...)?.focus()`.
- Keep the existing Time helper text (the closed or no-times hint) visible. The date and time errors repeat it as an error only after submit.
- Error text uses `text-destructive` and is plain text. The messages are constants plus the weekday name, and no user input is echoed into messages.
- Remove the `required`-attribute reliance from the old Feature 6 note. Validation is now owned by `validateBooking`.
- `BookingForm.tsx` is already sizeable. If it passes about 200 lines, move the summary into a small `ErrorSummary` component in the same folder.


<!-- blueprint:completion {"schemaVersion":2,"specBytes":9225,"specSha256":"391a1e760ee1d3400405ba58126bfb993b3576743e6eb4868fce5871dfe65875","branch":"refs/heads/feature/booking-form-validation","head":"e447bd3c5a176cbe6e65038ef86dc850d3736e91","baseRef":"refs/heads/main","baseCommit":"e447bd3c5a176cbe6e65038ef86dc850d3736e91","sourceTree":"8ffc3c9a06c6b2fe4bd11c7a59bd3582d863105e","landing":"local-merge","absentOptional":[]} -->

## Try it now

Run or do:

Run `npm run dev`, open http://localhost:3000/book, press **Continue** without filling anything in, then choose any service.

Expected:

No browser pop-up appears. Red messages show under Service, Date, Your name and Phone number, focus jumps to the Service dropdown, and the message above Continue reads "Please fix 4 fields: Service, Date, Your name, Phone number." Choosing a service clears its error and the summary changes to "Please fix 3 fields: Date, Your name, Phone number."

This proves:

Submitting shows the form's own error messages, moves focus to the first problem, and errors clear as soon as each field is fixed.
