# Fix: Comprehensive README

**Type:** Fix
**Status:** verified
**Branch:** fix/comprehensive-readme

## The problem

`README.md` is still the create-next-app boilerplate ("Getting Started", "Learn More", "Deploy on Vercel"). The only project-specific part is the Configuration section added in the photos fix. Someone landing on the GitHub repo can't tell what the project is, what it does, how it's built, or what it looks like. For a portfolio project, the README is the first impression.

## The fix

Replace `README.md` with a comprehensive project README written for portfolio visitors and developers. Every claim must match the real codebase. Keep the Configuration content that's already there.

Sections, in order:

1. **Title and description.** "Brass & Blade", with the tagline and a short paragraph:
   - a premium, responsive website for a fictional barbershop, built as a portfolio project;
   - booking requests go through a pre-filled WhatsApp message, with no backend or database.

   Add a one-line note that the shop, its barbers and its reviews are fictional.
2. **Key features.** A concise grouped list of what's actually built:
   - **Pages:** home, services and pricing, barbers, gallery with lightbox, contact and location, booking.
   - **Booking flow:** form with prefill from `?service=` and `?barber=`, 30-minute slots within opening hours, inline validation, a review step, a WhatsApp handoff, and a confirmation screen.
   - **Responsive and accessible:** WCAG 2.2 A/AA axe scans, keyboard support, 44px tap targets, and reduced-motion support.
   - **SEO:** per-page metadata, Open Graph and Twitter cards, a generated share image, a sitemap, robots, and `HairSalon` JSON-LD.
   - **Performance:** a static prerender of every route, a priority hero image, lazy images, and CLS under 0.1.
3. **Tech stack.** A table:
   - Next.js 16 (App Router, `cacheComponents`), React 19, TypeScript and Tailwind CSS v4;
   - shadcn/ui (Radix) and Lucide icons;
   - `next/font`, `next/image` and `next/og`;
   - Playwright and axe-core for tests;
   - Vercel for hosting.

   Versions come from `package.json`.
4. **Screenshots.** Markdown image tags with short captions for each committed PNG in `docs/screenshots/`.
5. **Getting started.** Prerequisites (Node.js), `npm install`, `cp .env.example .env.local`, `npm run dev`, then open `http://localhost:3000`.
6. **Scripts.** A table of `dev`, `build`, `start`, `lint` and `test:browser`, with what each does.
7. **Configuration.** The existing env-var notes, kept and tidied: `NEXT_PUBLIC_WHATSAPP_NUMBER` and `NEXT_PUBLIC_SITE_URL`, plus `.env.example` → `.env.local` locally and Vercel project settings for production.
8. **Project structure.** A short tree of `app/`, `components/`, `lib/` (including `lib/data/`), `e2e/`, `public/images/` and `blueprint/`, with one-line purposes.
9. **Testing.** What `npm run test:browser` covers: smoke, responsive at three widths, motion, axe, keyboard and performance. It builds and serves the app on port 3100.
10. **Deployment.** Vercel: import the repo, set the env vars, and use the default build (`npm run build`). The custom domain is optional.
11. **Credits and license notes.** Photos come from Unsplash under the Unsplash License, with a link to `public/images/CREDITS.md`. The brand is fictional. Add no software license statement, because the repository doesn't declare one.

### Screenshots (decision: capture real ones)

Capture 6 viewport-sized PNGs once with the existing Playwright install against a production build, and commit them to `docs/screenshots/`:

| File | Page and state | Viewport |
| --- | --- | --- |
| `home-desktop.png` | `/` hero | 1280×800 |
| `services-desktop.png` | `/services` | 1280×800 |
| `barbers-desktop.png` | `/barbers` | 1280×800 |
| `gallery-lightbox-desktop.png` | `/gallery` with the lightbox open | 1280×800 |
| `booking-review-desktop.png` | `/book` on the review step, with sample data | 1280×800 |
| `home-mobile.png` | `/` with the mobile menu open | 390×844 |

Rules for the capture:

- Capture after animations settle, with reduced motion emulated, so every screenshot is crisp.
- The capture script is a throwaway in the scratchpad and is not committed.
- Neither the test suite nor the dependencies change.
- Each PNG stays under about 400 KB. If one is larger, recompress it with macOS `sips` (built in).
- The booking screenshot uses obviously fake sample data (a name like "Alex Sample" and the placeholder number). No real personal data.

### Must not break

- Don't change any product code, tests, config or dependencies.
- `.env.local` stays uncommitted.
- Every command and path in the README must actually work in this repo.

## Build steps

- [x] **1. Capture screenshots.**
  - Build the app, serve it locally on a spare port, run the scratch Playwright capture script, and save the 6 PNGs to `docs/screenshots/`.
  - **Done when:**
    - all 6 files exist;
    - each is a valid PNG at the listed viewport size and under about 400 KB;
    - each, when viewed, shows the right page and state with no placeholder or half-faded content.

- [x] **2. Write the README.**
  - Replace `README.md` with the 11 sections above.
  - **Done when:**
    - every image tag points to an existing file in `docs/screenshots/`;
    - every script named in the README exists in `package.json`;
    - every path in the project-structure tree exists;
    - lint and build still pass;
    - `npm run test:browser` still passes 57/57, as a sanity check that nothing else changed.

## Verify

- Open `README.md` in the IDE's Markdown preview, or on GitHub after merge. The sections read clearly and all 6 screenshots render.
- Follow the Getting started steps on a clean clone (`npm install`, copy the env file, `npm run dev`). The site runs at `http://localhost:3000`.

## Notes

- The README is for portfolio visitors and developers on GitHub. Keep it scannable, with headings, short lists and tables, and no marketing fluff.
- Don't mention the Blueprint workflow internals beyond one line in the project structure (the `blueprint/` folder holds the planning docs and feature history).
- This is documentation and static images only. Independent review is not expected under `when-sensitive`.
- Implementation notes:
  - **Image formats.** The three photo-heavy screenshots (`home-desktop`, `barbers-desktop`, `gallery-lightbox-desktop`) are JPEG at quality 82, made with `sips`, instead of PNG. As PNG they were 568–832 KB, over the ~400 KB target, and `sips` can't meaningfully recompress PNG. They're now 140–168 KB. The text-heavy shots stay PNG at 56–95 KB.
  - **Booking capture.** The booking review screenshot was recaptured scrolled 200px, so the whole review card, including the Edit and Send buttons, is in frame.
  - **Prerequisite.** The README states Node.js 20.9 or newer, from Next 16's `engines.node` (`>=20.9.0`).
  - **Checks.** Every image link, script and structure path in the README was verified to exist. The capture script was a throwaway: run once from a temporary file and deleted, never committed.


<!-- blueprint:completion {"schemaVersion":2,"specBytes":7102,"specSha256":"5223dce2627e9d7c2141b0fea1357176209da9f595d9bcfaa49d33748f7dc97a","branch":"refs/heads/fix/comprehensive-readme","head":"959d3b71791066c37bc11bf711bbfae544e559f0","baseRef":"refs/heads/main","baseCommit":"959d3b71791066c37bc11bf711bbfae544e559f0","sourceTree":"94cb0e7752f6f39eabbdf0e29911bccd23e80f9e","landing":"local-merge","absentOptional":[]} -->

## Try it now

Run or do:

Open `README.md` in your editor's Markdown preview (Cmd+Shift+V in VS Code), or view it on GitHub after the push.

Expected:

The preview shows "Brass & Blade" followed by description, features, tech stack, getting started, configuration, project structure, testing, deployment and credits sections. The Screenshots section displays six images: the homepage hero, services, barbers, the gallery lightbox, the booking review, and the mobile menu.

This proves:

The README describes the project accurately, and every screenshot link in it resolves to a real image.
