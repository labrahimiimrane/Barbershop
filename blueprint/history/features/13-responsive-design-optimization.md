# Feature: Responsive Design Optimization

**From build-plan:** feature 13
**Build attempt:** 1
**Branch:** feature/responsive-design-optimization
**Status:** verified

## Goal

Make every public page work well on phones, tablets and desktops. The plan names four requirements:

- responsive layouts;
- mobile-friendly navigation;
- an optimized booking experience on small screens;
- consistent spacing and typography.

The current layouts have never been checked in a browser. This feature first adds a repeatable Playwright responsive audit (sideways overflow and tap-target sizes) with screenshots at 375, 768 and 1280px. It then fixes the problems the audit and code review show, starting with the known undersized controls.

## In scope

- **Responsive audit test** in `e2e/responsive.spec.ts`, run by the existing `npm run test:browser`.
  - It covers the 6 public pages (`/`, `/services`, `/barbers`, `/gallery`, `/book`, `/contact`) at three viewports: mobile 375×812, tablet 768×1024 and desktop 1280×800. That makes 18 cases.
  - **No sideways overflow.** After load, `document.documentElement.scrollWidth <= window.innerWidth`.
  - **Screenshots.** Each case saves a full-page screenshot to `test-results/responsive/<page>-<width>.png`. The folder is already git-ignored. Screenshots are review evidence only, not visual baselines.
  - **Tap targets at 375px.** Every visible `button`, `select`, `input`, and every `a` styled as a button (`[data-slot=button]`, or an `<a>` with a button class) is at least 44px tall. Every other visible link in `header`, `main` and `footer` is at least 24px tall.
  - **Overlay controls at 375px.** In the open mobile menu, the menu trigger and the sheet's close button are at least 44×44. In the gallery lightbox, the Previous, Next and Close buttons are at least 44×44.
- **Known undersized controls,** found by reading the code:

  | Control | Current size | Fix |
  | --- | --- | --- |
  | Service and barber card "Book" buttons | `h-10` (40px) | `h-11` (44px) |
  | Mobile menu trigger | `icon-lg` (36px) | `size-11` |
  | Lightbox Previous/Next | `icon-lg` (36px) | `size-11` |
  | Sheet and Dialog close buttons (`components/ui/sheet.tsx`, `components/ui/dialog.tsx`) | `icon-sm` (28px) | `size-11` (44px), repositioned so they don't crowd the content |
  | Footer text links (phone, WhatsApp, map, socials) | small inline links | `inline-flex min-h-6 items-center` at least, with list spacing kept readable |

- **Fixes for audit failures.** Repair every overflow or tap-target failure the audit reports, and any clear layout defect visible in the 18 screenshots. For example:
  - text clipped or overlapping;
  - cramped or uneven spacing between sections;
  - headings too large for 375px;
  - card grids or button rows that break at 768px;
  - the booking form or its review and sent screens not using the full width cleanly on mobile.

  Fixes are Tailwind class changes in existing components only.
- **Booking on small screens.** At 375px, the `/book` form's controls, the Continue button and the review and sent actions are full width and at least 44px tall. Date and time stack in one column below `sm`.

## Out of scope

- New components, pages, content, or layout redesigns beyond fixing defects.
- Animations and transitions (Feature 14).
- Keyboard-navigation, semantic-HTML and performance work beyond tap targets (Feature 15).
- Pixel-diff visual regression baselines and committed screenshots.
- Browsers other than Chromium, and real-device testing.
- Adding browser tests to lint/build, Verify, or CI.

## Build loop

- `workflow.stepReview` is `feature`. Build all steps in `/implement`, then review the finished feature as a whole.
- `workflow.checkpointCommits` is `disabled`, so there are no checkpoint commits. `/complete` creates the single feature commit on `feature/responsive-design-optimization`.
- After each step, run `npm run lint` and `npm run build`. From Step 2 on, also run `npm run test:browser`. All must pass, except that Step 1's audit is expected to fail until Step 2.
- These are layout and CSS changes with no data flow, so independent review is not expected under `when-sensitive`.

## Build steps

- [x] **1. Responsive audit test.**
  - Add `e2e/responsive.spec.ts` with the 18 page/viewport cases (overflow check, screenshot, and the 375px tap-target checks) and the two overlay checks (mobile menu, gallery lightbox).
  - Record the first run's failures, the expected baseline, in the step notes.
  - **Done when:**
    - Lint and build pass.
    - `npm run test:browser` runs all new cases. Any failures name the page, the viewport, and the offending element's selector or text.
    - 18 screenshots exist under `test-results/responsive/`.

- [x] **2. Fix known undersized controls.**
  - Apply the size table in In scope to `ServiceCard`, `BarberCard`, `MobileNav`, `GalleryGrid`, `components/ui/sheet.tsx`, `components/ui/dialog.tsx` and `SiteFooter`.
  - **Done when:**
    - Lint and build pass.
    - The tap-target and overlay checks for these controls pass in `npm run test:browser`.

- [x] **3. Fix remaining audit and screenshot defects.**
  - Fix every remaining overflow or tap-target failure.
  - Review all 18 screenshots and fix the clear layout defects found, including the booking small-screen requirements.
  - List each fix (page, viewport, problem, change) in the final handoff.
  - **Done when:**
    - Lint and build pass.
    - `npm run test:browser` is fully green: the smoke test plus all responsive cases.
    - A final screenshot review at 375, 768 and 1280px shows no clipped text, overflow, overlapping elements or broken grids on any of the 6 pages.

## Files / areas

- `e2e/responsive.spec.ts` (new).
- `components/services/ServiceCard.tsx`, `components/barbers/BarberCard.tsx`: Book button height.
- `components/site/MobileNav.tsx`: trigger size.
- `components/gallery/GalleryGrid.tsx`: Previous and Next size.
- `components/ui/sheet.tsx`, `components/ui/dialog.tsx`: close button size and position. These are shadcn files owned by the project; the edits are local class changes.
- `components/site/SiteFooter.tsx`: link target height.
- Step 3 may touch other existing components and pages under `app/` and `components/`, with class-level changes only.

## Data / contracts

- No data, routes or public URLs change.
- The test contract:
  - `scrollWidth <= innerWidth` on every page and viewport.
  - Tap targets at 375px are at least 44px tall for buttons and controls, and at least 24px tall for text links (WCAG 2.2 target-size minimum).
  - Overlay close and navigation buttons are at least 44×44.
- Screenshot paths are `test-results/responsive/<slug>-<width>.png`, with slugs `home`, `services`, `barbers`, `gallery`, `book` and `contact`.

## Testing

- **Browser tests:** `npm run test:browser` is the gate from Step 2 onward. The new responsive spec stays in the suite as a regression guard.
- **Screenshots:** they're evidence for the human-style layout review in Step 3. They don't prove pixel fidelity or behaviour in browsers other than Chromium.
- **Unit tests:** no unit test runner is configured, so there are no unit tests. This feature has no new logic.

## Notes for the AI

- Measure with `locator.boundingBox()`. Skip elements that aren't visible, have a zero-size box, or sit inside closed overlays. Measure overlay controls only after opening the menu or lightbox.
- The skip link is visually hidden until it's focused. Exclude it (`a[href="#main"]`) from the 375px measurements.
- Inline links inside paragraphs are excluded from the 24px rule. WCAG exempts targets that sit within a sentence.
- Keep the header compact. A 44px trigger fits inside the 64px (`h-16`) bar.
- Restyle with Tailwind only. Keep the dark/gold tokens, and don't add CSS files or dependencies.
- Use `page.setViewportSize` per case, or parametrized `test.use({ viewport })` blocks. Wait for `networkidle` or the page's `h1` before measuring.
- Step 1 baseline (first audit run): all 18 overflow cases passed, with no sideways scroll at 375, 768 or 1280px, and 18 screenshots were saved. 8 checks failed, all on target size:
  - **Tap targets at 375px on all 6 pages:**
    - mobile menu trigger 36×36;
    - service and barber card Book buttons 40px tall;
    - footer links 18–20px;
    - the homepage "Contact details" link 20px;
    - the `/contact` social links 23px.
  - **Overlays:** the menu trigger and close button, and the lightbox Previous, Next and Close buttons.
- Step 3 changes beyond the size table:
  - **Header (768px):** the logo wrapped onto two lines. The inline nav and header CTA now appear from `lg` (1024px) instead of `md`. Tablets use the menu button and sheet, which include Book appointment. The logo is `whitespace-nowrap shrink-0`.
  - **Hero (all widths):** the placeholder `public/images/hero.svg` drew its own "Brass & Blade / PLACEHOLDER PHOTO" label and scissors, which showed through behind the hero heading. The label and scissors were removed from that placeholder; the background and frame stay. The hero overlay is unchanged.
  - **Remaining tap targets:** the homepage "Contact details" link and the `/contact` social links.
  - **Test robustness:** screenshots now scroll the page and wait for lazy images, and the lightbox check waits for the dialog's zoom-in animation before measuring.


<!-- blueprint:completion {"schemaVersion":2,"specBytes":9374,"specSha256":"3e51b8856928ffeda2b62a1d61e387ecfc276c8027468631ac2e0d0751abe585","branch":"refs/heads/feature/responsive-design-optimization","head":"a8a4f748c5de7ac0083dd29df501e463f832f025","baseRef":"refs/heads/main","baseCommit":"a8a4f748c5de7ac0083dd29df501e463f832f025","sourceTree":"c7c3dd0195fb2a36f3103198cee7235b9bea52c2","landing":"local-merge","absentOptional":[]} -->

## Try it now

Run or do:

Run `npm run test:browser`, then open `test-results/responsive/home-768.png`.

Expected:

The terminal shows `27 passed`. The screenshot shows the tablet homepage with "Brass & Blade" on one line at the top left and a menu button at the top right, and the hero heading has no faint ghost text behind it.

This proves:

No page scrolls sideways at phone, tablet or desktop width, the touch targets meet their minimum sizes, and the tablet header and hero are fixed.
