# Feature: Accessibility and Performance

**From build-plan:** feature 15
**Build attempt:** 1
**Branch:** feature/accessibility-and-performance
**Status:** verified

## Goal

Make the site measurably accessible and lean before deployment. The plan's bar is "accessible to everyone" and "optimized for performance".

- **Accessibility:** an automated axe-core scan (WCAG 2.2 A/AA) of every page and the key interactive states, plus keyboard-only tests of the header, mobile menu, gallery lightbox and booking flow. Every violation the scan finds is fixed.
- **Performance:** concrete fixes:
  - drop the unused font and starter assets;
  - confirm that only the hero image loads eagerly;
  - keep cumulative layout shift (CLS) under 0.1;
  - record each route's JavaScript size.
- **Favicon:** the default Next.js favicon is replaced with a branded Brass & Blade icon.

## In scope

- **axe-core dev dependency.** Add `axe-core` explicitly as a `devDependency`, pinned to `4.14.1`. That's the version already in the lockfile through `eslint-plugin-jsx-a11y`, so nothing new is downloaded. Tests inject it with `page.addScriptTag({ path: require.resolve("axe-core") })`. Add no `@axe-core/playwright` wrapper.
- **Accessibility scan** (`e2e/a11y.spec.ts`):
  - Run `axe.run` with the tags `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa` and `wcag22aa`.
  - Pages: all 6 (`/`, `/services`, `/barbers`, `/gallery`, `/book`, `/contact`) at 1280px and at 375px.
  - States, each scanned at the relevant width:
    - mobile menu open (375px);
    - gallery lightbox open;
    - `/book` with the validation errors shown (Continue on an empty form);
    - `/book` on the review step (valid data entered).
  - It fails on any violation. The failure message lists the rule id, impact and target selectors.
- **Keyboard tests** (`e2e/keyboard.spec.ts`):
  - **Skip link:** the first Tab on `/` focuses "Skip to content". Enter moves focus to `#main`.
  - **Header nav (1280px):** Tab reaches Home, Services, Barbers, Gallery, Contact and "Book appointment" in that order, each with a visible focus indicator (non-`none` outline or box-shadow).
  - **Mobile menu (375px):** Enter on the menu button opens the sheet, and focus moves inside it. Escape closes it, and focus returns to the menu button.
  - **Lightbox:** on `/gallery`, Enter on the first tile opens it ("1 of 6"). ArrowRight shows "2 of 6". Escape closes it, and focus returns to the first tile.
  - **Booking:** on `/book`, Tab order is Service → Barber → Date → Name → Phone → Continue. Time is disabled until a date is chosen, so Tab skips it. Enter on Continue with an empty form focuses Service and shows the error summary.
- **Fix every violation and keyboard failure found.** Typical fixes are colour-contrast adjustments to the theme tokens or classes, missing accessible names, and landmark or heading-order issues. Fixes are minimal class, attribute or token changes in existing files. List each one in the handoff.
- **Performance fixes:**
  - Remove the unused `Geist_Mono` font from `app/layout.tsx`. Nothing in the app uses `font-mono`. Point `--font-mono` in `app/globals.css` at a system monospace stack.
  - Delete the five unreferenced create-next-app SVGs in `public/` (`file.svg`, `globe.svg`, `next.svg`, `vercel.svg`, `window.svg`).
  - Image loading test, in `e2e/a11y.spec.ts` or a small `e2e/performance.spec.ts`. On `/`:
    - the hero `<img>` has `fetchpriority="high"`, not `loading="lazy"`;
    - every other `<img>` on `/`, `/barbers` and `/gallery` has `loading="lazy"`.
  - Layout-shift test: on each of the 6 pages at 375px, the buffered `layout-shift` entries (ignoring those with `hadRecentInput`) sum to less than 0.1 after load.
  - Record each route's first-load JavaScript size from `npm run build` output, or from `.next` build stats if the Turbopack output omits sizes, in the handoff and in a short note in the spec. There's no hard budget number, because none is established. Any route clearly heavier than the others gets a one-line explanation.
- **Branded favicon.**
  - Add `app/icon.tsx`, a 32×32 PNG via `ImageResponse` from `next/og`, with a gold "B&B" on the near-black background, matching the share image.
  - Delete `app/favicon.ico`, so the generated icon is the only one.

## Out of scope

- Lighthouse, Lighthouse CI, Web Vitals reporting, or analytics (choice made in the spec review).
- Real-device or screen-reader testing such as VoiceOver or NVDA. The axe and keyboard tests are the automated evidence. Screen-reader passes stay a manual follow-up.
- Browsers other than Chromium.
- Replacing the placeholder SVG images with real photos, image CDNs, or format conversion.
- An Apple touch icon, web manifest, or PWA support.
- New features, copy changes, or redesigns beyond what a violation fix needs.
- Deployment configuration (Feature 16).

## Build loop

- `workflow.stepReview` is `feature`. Build all steps in `/implement`, then review the finished feature as a whole.
- `workflow.checkpointCommits` is `disabled`, so there are no checkpoint commits. `/complete` creates the single feature commit on `feature/accessibility-and-performance`.
- After each step, run `npm run lint`, `npm run build` and `npm run test:browser`. All must pass, except that Step 1's new scan may fail until Step 2 fixes its findings.
- This touches presentation, test tooling and static assets only, with no data flow or external side effect. Independent review is not expected under `when-sensitive`.

## Build steps

- [x] **1. Accessibility scan and keyboard tests.**
  - Add `axe-core@4.14.1` as a dev dependency, `e2e/a11y.spec.ts` and `e2e/keyboard.spec.ts`.
  - Record the first run's violations and keyboard failures (the baseline) in the spec notes.
  - **Done when:**
    - Lint and build pass.
    - The new specs run: all 12 page scans, all 4 states and all 5 keyboard flows.
    - Every failure names its rule or step, page and element.

- [x] **2. Fix accessibility findings.**
  - Fix each violation and keyboard failure from the baseline.
  - **Done when:**
    - Lint and build pass.
    - `npm run test:browser` is fully green, including every a11y scan and keyboard flow.
    - The 25 responsive checks and 2 motion checks still pass.

- [x] **3. Performance fixes and favicon.**
  - Remove `Geist_Mono` and the starter SVGs.
  - Add the image-loading and layout-shift tests.
  - Add `app/icon.tsx` and delete `app/favicon.ico`.
  - Record the per-route JavaScript sizes.
  - **Done when:**
    - Lint and build pass, and the build lists `/icon` or the icon route.
    - The built `<head>` links the generated icon.
    - `npm run test:browser` is fully green, including the image-loading and CLS checks.
    - No file references a removed asset or font.

## Files / areas

- `package.json`, `package-lock.json`: the `axe-core` devDependency.
- `e2e/a11y.spec.ts`, `e2e/keyboard.spec.ts`, and possibly `e2e/performance.spec.ts` (new).
- Step 2 fixes: existing files under `app/` and `components/`, and the theme tokens in `app/globals.css`. Only what the findings require.
- `app/layout.tsx`: remove `Geist_Mono`.
- `app/globals.css`: the `--font-mono` fallback.
- `public/*.svg`: delete the five starter SVGs, and keep `public/images/`.
- `app/icon.tsx` (new). `app/favicon.ico` is deleted.

## Data / contracts

- No data, routes or public URLs change, other than the new generated icon route served by the Next metadata convention.
- Accessibility contract:
  - zero axe violations for the listed tags on every scanned page and state;
  - every interactive element reachable by keyboard, in a logical order, with a visible focus indicator;
  - focus correctly moved into and back out of overlays.
- Performance contract:
  - only the hero image loads eagerly with high priority;
  - CLS is under 0.1 on all pages at mobile width;
  - nothing unused is shipped from `public/` or the font loader.

## Testing

- **Browser tests:** `npm run test:browser` covers the smoke, responsive, motion, a11y, keyboard and performance specs.
- **Evidence limits:** the axe scan and keyboard tests are automated, but they don't prove the experience with a screen reader. That remains a manual follow-up and is listed as remaining risk.
- **Unit tests:** no unit test runner is configured, so there are no unit tests. There's no new logic.

## Notes for the AI

- axe runs against the rendered DOM. Wait for the `h1`, for `#service` on `/book`, and for the dialog's open animation (as the existing lightbox test does) before scanning.
- If a contrast fix changes a theme token, check that the gold-on-dark brand look survives. Prefer adjusting `--muted-foreground` or the specific class over changing `--primary`.
- Don't disable axe rules to make the scan pass. A rule may be excluded only with a written reason in the spec notes, and only if it's a proven false positive. Report any such case to the user.
- The `layout-shift` measurement uses `PerformanceObserver` with `buffered: true` inside `page.evaluate`, after a short settle following load.
- Keep `app/icon.tsx` static (no request data and no `new Date()`), because `cacheComponents` is on.
- Step 1 baseline (first run of the a11y and keyboard specs): all 12 page scans (6 pages at 1280 and 375px) passed with zero WCAG A/AA violations. So did the lightbox and `/book` review states, and the keyboard flows for the skip link, the header nav (order and visible focus), the mobile menu and the lightbox. The three failures were all test artifacts, not site defects:
  1. **`/book` error state, and booking keyboard submit.** `getByRole("alert")` also matched Next.js's hidden route announcer. Fixed by matching the error summary by its text.
  2. **Mobile menu open.** `color-contrast` was flagged on the hero Book button behind the menu, because it was still mid-way through the Feature 14 fade-in when the menu opened (about 0.9s after load). Fixed by letting the page's animations settle before opening the menu. No axe rule was disabled.

- Step 2 outcome: the corrected baseline had zero site-level accessibility violations or keyboard failures, so no product fixes were needed for Step 2.
- Step 3 findings and changes:
  - **Hero image priority.** In Next 16 the `priority` prop on `next/image` is deprecated and rendered no `fetchpriority` and no preload. The hero now uses `fetchPriority="high"` with `loading="eager"`, as the bundled Next 16 docs recommend for a single LCP image.
  - **Removed assets.** The `Geist_Mono` font loader is gone (`--font-mono` now uses a system monospace stack), along with the five starter SVGs and `app/favicon.ico`. The generated `/icon` (32×32 PNG) replaces the favicon and is linked in `<head>`.
  - **Per-route first-load JavaScript.** Measured from the script chunks each built page loads, because the Turbopack build output omits sizes:

    | Route | Chunks | Raw | gzip |
    | --- | --- | --- | --- |
    | `/` | 11 | 660 kB | 209 kB |
    | `/services` | 10 | 642 kB | 202 kB |
    | `/barbers` | 11 | 656 kB | 207 kB |
    | `/gallery` | 11 | 660 kB | 209 kB |
    | `/book` | 11 | 656 kB | 207 kB |
    | `/contact` | 10 | 642 kB | 202 kB |

    The shared Next.js/React runtime, plus the client mobile-menu sheet in the site-wide header, accounts for nearly all of it. No route is notably heavier than the others; the per-route extra is about 7 kB.
  - **Shared test helpers.** They live in `e2e/helpers.ts`.


<!-- blueprint:completion {"schemaVersion":2,"specBytes":11434,"specSha256":"c3d5badcac8d864dae21b8fbbc31f9e7a4c0678060df88be1493b939b0cd68ae","branch":"refs/heads/feature/accessibility-and-performance","head":"5f4a525d19cc2a49f9c97935410eb1f100d6b6ca","baseRef":"refs/heads/main","baseCommit":"5f4a525d19cc2a49f9c97935410eb1f100d6b6ca","sourceTree":"d1f7f2f32d82e00bcc7a051e97d832d0466337b7","landing":"local-merge","absentOptional":[]} -->

## Try it now

Run or do:

Run `npm run test:browser`, then `npm run dev`, open http://localhost:3000, press Tab once and then Enter.

Expected:

The tests report `57 passed`. In the browser the tab shows the gold "B&B" favicon. The first Tab reveals a "Skip to content" button, and Enter moves keyboard focus past the header into the page content.

This proves:

The site passes the automated accessibility and performance checks, keyboard users can skip straight to the content, and the branded favicon is live.
