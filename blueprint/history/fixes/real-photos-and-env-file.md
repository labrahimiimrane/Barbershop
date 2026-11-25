# Fix: Real photos and env file

**Type:** Fix
**Status:** verified
**Branch:** fix/real-photos-and-env-file

## The problem

1. **Placeholder images.** The site still shows the dark SVG placeholders from Feature 1, with "Barber portrait / PLACEHOLDER" and "Gallery photo / PLACEHOLDER" text and a textured hero:
   - `public/images/hero.svg`;
   - `public/images/barbers/*.svg` (3);
   - `public/images/gallery/*.svg` (6).

   A portfolio site should show real barbershop photography.
2. **No env file.** The two optional variables, `NEXT_PUBLIC_WHATSAPP_NUMBER` and `NEXT_PUBLIC_SITE_URL`, are only described in the README. There is no env file to fill in, and `.gitignore` ignores every `.env*` file, so even an example file can't be committed.

## The fix

### Photos (decision: free stock photos from Unsplash)

- Replace all 10 placeholders with real photos from Unsplash. The Unsplash License allows free commercial use without attribution, but credits are recorded anyway.
  - Download each through Unsplash's image CDN, already cropped and compressed with the URL parameters `w`, `h`, `fit=crop`, `q≈75`, `fm=jpg`. No image tooling or new dependency is added.

  | Image | Path | Size | Ratio | Max size |
  | --- | --- | --- | --- | --- |
  | Hero | `public/images/hero.jpg` | 2000×1250 | landscape | 450 KB |
  | Barber portraits ×3 | `public/images/barbers/<id>.jpg` | 1000×1250 | 4:5 | 250 KB each |
  | Gallery ×6 | `public/images/gallery/<id>.jpg` | 1200×1200 | square | 250 KB each |

  - Before use, view every downloaded file to confirm it matches its slot:
    - hero: a barbershop interior or a barber at work, dark enough for the gold and white text;
    - barbers: a barber in a working context;
    - gallery: a haircut, beard or shop shot matching the existing entry.
  - Confirm with `file` that each download is a real JPEG and nothing else.
- **Truthful alt text.** Update each gallery `alt`, and the hero `alt`, to describe what the chosen photo actually shows. Keep the existing ids and categories when the photo fits them. Barber alt stays `Portrait of <name>`.
- **Point the data at the new files.** In `lib/data/barbers.ts`, `lib/data/gallery.ts` and `components/home/Hero.tsx`, change every `.svg` path to `.jpg`.
- **Delete the 10 placeholder SVGs.**
- **Record credits** in `public/images/CREDITS.md`: for each file, the Unsplash photo URL, the photographer's name and profile URL, and a line on the Unsplash License. Barbers on the site are fictional. The photos show real people as representative stock imagery, and the credits file says so.
- **Must not break:**
  - The hero keeps `fetchPriority="high"` and `loading="eager"`. Everything else stays lazy.
  - Every image keeps its `next/image` sizing and `sizes`.
  - The text over the hero photo must still pass axe colour contrast. If it doesn't, strengthen the existing overlay gradient (classes only) rather than changing the brand colours.
  - The Open Graph image and icon are generated and stay unchanged.

### Env file (decision: committed `.env.example` plus a local `.env.local`)

- In `.gitignore`, add `!.env.example` after `.env*` so the example can be committed. Every other env file stays ignored.
- Add a committed `.env.example` documenting both variables with safe values:
  - `NEXT_PUBLIC_WHATSAPP_NUMBER=447700900123`, the existing fictional drama-range number, with a comment to replace it with the shop's real number in international format.
  - `NEXT_PUBLIC_SITE_URL=` left empty, with a comment that it's only needed for a custom domain because Vercel's URL is used automatically.
- Create `.env.local` (Git-ignored, never committed) with the same two lines so it's ready to edit locally.
- In the README Configuration section, add one line: copy `.env.example` to `.env.local` locally, and set the same variables in Vercel's project settings for production.
- No code changes are needed. `lib/whatsapp.ts` and `lib/site.ts` already read these variables with safe fallbacks, so empty values fall back as before.

## Build steps

- [x] **1. Env files.** Update `.gitignore`, add `.env.example`, create `.env.local`, and add the README line.
  - **Done when:**
    - `git check-ignore .env.example` reports it is *not* ignored.
    - `git check-ignore .env.local` reports it *is* ignored.
    - `npm run build` passes with `.env.local` present.
    - The built pages still link `https://wa.me/447700900123`.

- [x] **2. Real photos.** Find and download the 10 photos, view each, write `CREDITS.md`, update the paths and alt text, and delete the SVGs.
  - **Done when:**
    - Lint and build pass.
    - No `.svg` image path remains in `lib/data` or `Hero.tsx`.
    - `public/images` holds only the 10 JPGs and `CREDITS.md`.
    - Every JPG is within its size cap.
    - `npm run test:browser` passes all 57 tests, including the axe contrast checks over the hero, the image-loading checks and the CLS checks.
    - The refreshed screenshots for `/`, `/barbers` and `/gallery` at 375 and 1280px show the real photos with readable text.

## Verify

- Run `npm run dev` and open `/`, `/barbers` and `/gallery`. Real barbershop photos replace every placeholder, and the hero heading reads clearly over its photo.
- Open the gallery lightbox and check the caption matches the photo.
- Check `public/images/CREDITS.md` lists all 10 photos.
- Run `cp .env.example .env.local` (already done for you), change the WhatsApp number, and restart the dev server. Booking links now use the new number.

## Notes

- Downloaded images are untrusted data. Fetch only `images.unsplash.com` JPEGs into `public/images/`, and verify their type. Don't run or open anything else.
- Don't commit `.env.local`. It's created for the user's machine only.
- This touches static assets and config docs only. There's no personal-data flow or new external side effect at runtime, so independent review is not expected under `when-sensitive`.
- Implementation notes:
  - **Sources.** Photos were found through web search of Unsplash photo pages. Their free Unsplash License (none are Unsplash+), photographers and profile URLs were confirmed by reading each photo page.
  - **Downloads.** Final files came from Unsplash's image CDN (`images.unsplash.com`, resolved from each photo's public download link) with `w`, `h`, `fit=crop`, `crop=focalpoint`, `q` and `fm=jpg`.
  - **Verification.** Each file was checked with `file` and viewed before use. The hero (q=52, 409 KB) and the beard shot (q=56, 234 KB) were re-fetched at lower quality to meet their size caps. Luca's portrait was re-cropped (`fp-x=0.6`) so it shows the barber with the client.
  - **Test adjustments, no product changes:**
    - `e2e/performance.spec.ts` decodes the image `src` before matching, because JPGs are now served through `/_next/image?url=%2Fimages%2F…`.
    - The `e2e/a11y.spec.ts` page scans wait for the hero entrance animation to settle, matching the menu-state scan. The heavier real hero made the 1280px scan catch the Book button mid-fade.
    - The suite passed 57/57 on two consecutive runs.


<!-- blueprint:completion {"schemaVersion":2,"specBytes":7070,"specSha256":"c9cd88d0db4466158dba01ce545492a6c803304433a0b23024f567757a4667b7","branch":"refs/heads/fix/real-photos-and-env-file","head":"27a12a51c9da4e8d64491181a227ac693ae07c15","baseRef":"refs/heads/main","baseCommit":"27a12a51c9da4e8d64491181a227ac693ae07c15","sourceTree":"387aa3e5ad11896d76dc24706ee76b07dc8c4be1","landing":"local-merge","absentOptional":[]} -->

## Try it now

Run or do:

Set `NEXT_PUBLIC_WHATSAPP_NUMBER` in `.env.local` to your number, run `npm run dev`, and open http://localhost:3000, then /barbers and /gallery.

Expected:

The homepage hero shows the dark brick barbershop photo behind "Brass & Blade", the team cards and gallery show real barbershop photos instead of "PLACEHOLDER" tiles, and the booking and footer WhatsApp links use your number.

This proves:

Real photos have replaced every placeholder, and the WhatsApp number now comes from `.env.local`.
