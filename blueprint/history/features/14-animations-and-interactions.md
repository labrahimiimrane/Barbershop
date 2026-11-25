# Feature: Animations and Interactions

**From build-plan:** feature 14
**Build attempt:** 1
**Branch:** feature/animations-and-interactions
**Status:** verified

## Goal

Add subtle, CSS-only motion and polished hover feedback that fits the premium dark-and-gold look. Every new motion respects the visitor's reduced-motion setting, and so do the existing menu and dialog animations. There is no new JavaScript and no scroll-reveal.

## In scope

- **Reduced-motion foundation** in `app/globals.css`:
  - Smooth scrolling for in-page anchor links (`html { scroll-behavior: smooth }`), only under `@media (prefers-reduced-motion: no-preference)`.
  - A global `@media (prefers-reduced-motion: reduce)` rule. It sets `animation-duration` and `transition-duration` to `0.01ms`, `animation-iteration-count` to `1`, and `scroll-behavior` to `auto` on `*`, `::before` and `::after`, all `!important`. This also calms the existing shadcn sheet and dialog slide, fade and zoom animations and the `/book` loading pulse.
- **Hero entrance** (`components/home/Hero.tsx`): the eyebrow, `h1`, tagline and CTA fade up into place in a staggered sequence.
  - Use the installed `tw-animate-css` utilities: `motion-safe:animate-in fade-in slide-in-from-bottom-4 duration-700 fill-mode-both`.
  - Delays of about 0, 100, 200 and 300ms.
  - With reduced motion, everything is visible immediately.
- **Booking step transitions** (`BookingReview.tsx`, `BookingSent.tsx`): each section fades up gently when it appears (`motion-safe:animate-in fade-in slide-in-from-bottom-2 duration-300`). The focus logic is unchanged.
- **Hover and focus polish:**
  - **Cards lift slightly** (`motion-safe:hover:-translate-y-1` with a soft shadow, `transition-[transform,box-shadow] duration-300`): service cards (`ServiceCard`), barber cards (`BarberCard`), testimonial cards (`Testimonials`) and the `/contact` info cards.
  - **The arrow nudges right** on hover and focus (`group` plus `motion-safe:group-hover:translate-x-0.5 group-focus-visible:translate-x-0.5`) in the secondary links that have an arrow icon: "View all services", "Meet the whole team", "View full gallery" and "Contact details".
  - **Gallery tiles** zoom their image on keyboard focus as well as on hover (`group-focus-visible:scale-105`), so keyboard users get the same feedback.
  - **Primary gold buttons** keep their existing colour change and press nudge. They don't lift, so the motion stays subtle.

## Out of scope

- Scroll-reveal or other JavaScript-driven animation, and any new dependency (choice made in the spec review).
- Page-transition animations between routes, parallax, and animated backgrounds.
- Changing the existing image zoom duration, or Radix overlay animations apart from honouring reduced motion.
- Keyboard and semantic-HTML work beyond the gallery focus feedback, and performance work (Feature 15).

## Build loop

- `workflow.stepReview` is `feature`. Build all steps in `/implement`, then review the finished feature as a whole.
- `workflow.checkpointCommits` is `disabled`, so there are no checkpoint commits. `/complete` creates the single feature commit on `feature/animations-and-interactions`.
- After each step, run `npm run lint`, `npm run build` and `npm run test:browser`. All three must pass. The responsive suite guards against layout regressions.
- This is CSS and presentation only, with no data flow. Independent review is not expected under `when-sensitive`.

## Build steps

- [x] **1. Reduced-motion foundation and its test.**
  - Add the two media-query rules to `app/globals.css`.
  - Add `e2e/motion.spec.ts`:
    - With `reducedMotion: "no-preference"`, `getComputedStyle(document.documentElement).scrollBehavior` is `smooth`.
    - With `reducedMotion: "reduce"`, it is `auto`.
  - **Done when:** lint, build and `npm run test:browser` pass, including the new motion spec.

- [x] **2. Hero entrance and booking step transitions.**
  - Add the staggered entrance classes to `Hero.tsx`.
  - Add the fade-up classes to the `BookingReview` and `BookingSent` sections.
  - Extend `e2e/motion.spec.ts`:
    - With `reducedMotion: "no-preference"`, the hero `h1` has at least one running or finished CSS animation (`getAnimations().length > 0`).
    - With `reducedMotion: "reduce"`, it has none.
    - In both cases the `h1` ends fully visible (`opacity` 1).
  - **Done when:**
    - Lint, build and browser tests pass.
    - On the dev server the hero elements fade up in sequence on load.
    - The review and confirmation steps on `/book` fade in.

- [x] **3. Hover and focus polish.**
  - Add the card lift (Service, Barber, Testimonial and contact cards), the arrow nudge (4 links) and the gallery focus zoom.
  - **Done when:**
    - Lint, build and browser tests pass, including all responsive cases with no new overflow or tap-target failures.
    - On the dev server, hovering a service card raises it slightly with a soft shadow.
    - Hovering "View all services" nudges its arrow.
    - Tabbing onto a gallery tile zooms its image.
    - With the OS "reduce motion" setting on, none of these move. Colour changes remain.

## Files / areas

- `app/globals.css`: the motion media queries.
- `components/home/Hero.tsx`: the entrance classes.
- `components/booking/BookingReview.tsx`, `components/booking/BookingSent.tsx`: the section fade-up.
- `components/services/ServiceCard.tsx`, `components/barbers/BarberCard.tsx`, `components/home/Testimonials.tsx`, `app/contact/page.tsx`: the card lift.
- `components/home/FeaturedServices.tsx`, `components/home/TeamPreview.tsx`, `components/home/GalleryPreview.tsx`, `components/home/HoursLocation.tsx`: the arrow nudge.
- `components/gallery/GalleryGrid.tsx`: the focus zoom.
- `e2e/motion.spec.ts` (new).

## Data / contracts

- No data, routes or public URLs change.
- Motion contract:
  - Every transform or animation added here is gated behind `motion-safe:`, or neutralized by the global reduced-motion rule, or both.
  - Durations stay at 300ms or less for interactions, and 700ms or less for the one-off hero entrance.
  - Content is never hidden waiting for an animation. `fill-mode-both` with `fade-in` starts from opacity 0 only while the animation is running. Under reduced motion it resolves at once.

## Testing

- **Browser tests:** `npm run test:browser` covers the smoke test, the 25 responsive checks and the new motion spec. The motion spec emulates `reducedMotion` through Playwright's `test.use({ reducedMotion })` or `page.emulateMedia`.
- **Not automated:** how the motion looks and feels is checked by hand on the dev server. That's subjective, and screenshots can't capture it.
- **Unit tests:** no unit test runner is configured, so there are no unit tests. There's no new logic.

## Notes for the AI

- Prefer Tailwind and `tw-animate-css` utility classes. The only hand-written CSS is the two global media-query rules.
- Don't animate `width`, `height` or layout properties. Use only `transform`, `opacity` and `box-shadow`.
- A card's hover lift must not change its layout box. `translate` doesn't, so it stays clear of the tap-target and overflow tests.
- The responsive screenshot test scrolls the page before capturing. The hero entrance runs on load and will have finished by then.
- If `fill-mode-both` delays visibility in the `opacity` check, wait for animations to finish first (as the lightbox test does) before asserting `opacity` 1.
- Implementation notes:
  - The responsive screenshot helper now scrolls with `behavior: "instant"`. The new smooth anchor scrolling made its step-scroll too slow for lazy images to load, so 2 homepage cases timed out until this change.
  - The arrow nudge on the three outline-button links uses the button's built-in `group/button` scope. "Contact details" gets its own `group` class.


<!-- blueprint:completion {"schemaVersion":2,"specBytes":7801,"specSha256":"44afc0108dcc02c1361301d4f116dfa420486cffd552adcd4ceebe3353c3e529","branch":"refs/heads/feature/animations-and-interactions","head":"5c0a143afdef22549b48474d81787a74126ea82f","baseRef":"refs/heads/main","baseCommit":"5c0a143afdef22549b48474d81787a74126ea82f","sourceTree":"f71ab61c25ba6024ebb8e4f04c77c3c3813a8a61","landing":"local-merge","absentOptional":[]} -->

## Try it now

Run or do:

Run `npm run dev`, open http://localhost:3000, reload, then hover a "Popular services" card and "View all services".

Expected:

On load, "BARBERSHOP · EST. 2012", "Brass & Blade", the tagline and the Book appointment button fade up one after another. The service card rises slightly with a soft shadow, and the arrow in "View all services" nudges right. With the system "reduce motion" setting on, the hero appears instantly and nothing moves on hover.

This proves:

The site has subtle entrance and hover motion, and it respects the reduced-motion setting.
