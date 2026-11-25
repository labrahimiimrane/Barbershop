# Feature: SEO and Metadata

**From build-plan:** feature 12
**Build attempt:** 1
**Branch:** feature/seo-and-metadata
**Status:** verified

## Goal

Make every public page discoverable and share well. Today all six pages have a title and description. This feature adds:

- a single resolved site URL, so absolute links work on Vercel without setup;
- canonical URLs;
- Open Graph and Twitter social-preview tags;
- a generated branded 1200×630 share image;
- `sitemap.xml` and `robots.txt`;
- `HairSalon` structured data on the homepage, built from the existing business data.

## In scope

- **Site URL.** `SITE_URL` in a new `lib/site.ts`. It is resolved once, with no trailing slash:
  1. `process.env.NEXT_PUBLIC_SITE_URL`, when it parses as an absolute `http:` or `https:` URL. Use its `origin`.
  2. Otherwise `https://` plus `process.env.VERCEL_PROJECT_PRODUCTION_URL`, when that is set and non-empty. Vercel provides it automatically.
  3. Otherwise `http://localhost:3000`.

  Document `NEXT_PUBLIC_SITE_URL` in the README "Configuration" section.
- **Shared page metadata.** `pageMetadata({ title, description, path })` in `lib/site.ts` returns a `Metadata` object with:
  - `title`;
  - `description`;
  - `alternates.canonical: path`;
  - `openGraph`: type `website`, `siteName: BUSINESS.name`, `locale: "en_GB"`, `url: path`, `title`, `description`, `images: [OG_IMAGE]`;
  - `twitter`: `card: "summary_large_image"`, `title`, `description`, `images: [OG_IMAGE.url]`.
- **Root layout metadata** in `app/layout.tsx`:
  - `metadataBase: new URL(SITE_URL)`;
  - `title: { default: "Brass & Blade Barbershop", template: "%s | Brass & Blade" }`, using `BUSINESS.name`;
  - the existing description;
  - the homepage's Open Graph, Twitter and canonical values (`/`) via `pageMetadata`.
- **Page metadata.** Each page calls `pageMetadata` with its own path and a short title that the template expands. The rendered `<title>` text is unchanged from today:

  | Page | Title | Path |
  | --- | --- | --- |
  | `/services` | "Services & Pricing" | `/services` |
  | `/barbers` | "Our Barbers" | `/barbers` |
  | `/gallery` | "Gallery" | `/gallery` |
  | `/book` | "Book an Appointment" | `/book` |
  | `/contact` | "Contact & Location" | `/contact` |

  The existing descriptions stay as they are.
- **Generated share image.** `app/opengraph-image.tsx` uses `ImageResponse` from `next/og`, which is bundled with Next, so there is no new dependency.
  - Size 1200×630, PNG.
  - It shows the shop name, tagline, and "Barbershop · Book on WhatsApp" in gold and off-white on a near-black background.
  - It uses the default font, so nothing is fetched at build time.
  - Its `alt` text names the shop.
  - `OG_IMAGE` in `lib/site.ts` is `{ url: "/opengraph-image", width: 1200, height: 630, alt }`, so every page's `og:image` points to it explicitly.
- **Sitemap and robots.**
  - `app/sitemap.ts` lists the 6 public routes as absolute URLs built from `SITE_URL`, in this order: `/`, `/services`, `/barbers`, `/gallery`, `/book`, `/contact`. It has no `lastModified`.
  - `app/robots.ts` allows all user agents on `/` and references `${SITE_URL}/sitemap.xml`.
- **Structured data.** `app/page.tsx` renders one `<script type="application/ld+json">` containing a schema.org `HairSalon` object built from data:
  - `@context`, `@type`, `name`, `description`;
  - `url: SITE_URL`;
  - `image`: the absolute share-image URL;
  - `telephone: BUSINESS.phone`;
  - `address`: a `PostalAddress` with `streetAddress: BUSINESS.address`;
  - `priceRange`: the lowest and highest service price, formatted with `formatPrice` (for example "€20.00 – €52.00");
  - `openingHoursSpecification`: one entry per open day, with `dayOfWeek: "https://schema.org/<Day>"`, `opens` and `closes`. Closed days are omitted;
  - `sameAs`: the social URLs.

  It is serialized with `JSON.stringify(data).replace(/</g, "\\u003c")`, the pattern the Next docs recommend.

## Out of scope

- Per-route Open Graph images (one shared image is enough), and Twitter-specific image files.
- A favicon or app icon redesign. The default `app/favicon.ico` stays, and it is noted as a follow-up.
- `lastModified` dates, hreflang, analytics, and search-console verification tags.
- `noindex` rules. All six pages are public. `/book` stays indexable.
- Structured data for services, reviews (`AggregateRating`) or people.
- Removing the unused starter SVGs in `public/`.
- Adding a test runner.

## Build loop

- `workflow.stepReview` is `feature`. Build all steps in `/implement`, then review the finished feature as a whole.
- `workflow.checkpointCommits` is `disabled`, so there are no checkpoint commits. `/complete` creates the single feature commit on `feature/seo-and-metadata`.
- After each step, run `npm run lint` and `npm run build`. Both must pass.
- This feature adds only public metadata from public business data, with no personal data or external side effect. Independent review is not expected under `when-sensitive`.

## Build steps

- [x] **1. Site URL and shared page metadata.**
  - Add `lib/site.ts` with `SITE_URL`, `OG_IMAGE` and `pageMetadata`.
  - Update the `app/layout.tsx` metadata and the five page metadata exports.
  - Add the README note.
  - **Done when:**
    - Lint and build pass.
    - Each of the 6 built pages has an unchanged `<title>`, and also has:
      - `<link rel="canonical">` with its path on `http://localhost:3000`;
      - `og:title`, `og:description`, `og:url`, `og:site_name`, `og:image` (`…/opengraph-image`) and `twitter:card` = `summary_large_image`.
    - A scratch run of `SITE_URL` resolution gives:
      - unset → `http://localhost:3000`;
      - `NEXT_PUBLIC_SITE_URL=https://brassandblade.example/` → `https://brassandblade.example`;
      - an invalid `NEXT_PUBLIC_SITE_URL` with `VERCEL_PROJECT_PRODUCTION_URL=bb.vercel.app` → `https://bb.vercel.app`.

- [x] **2. Share image, sitemap and robots.**
  - Add `app/opengraph-image.tsx`, `app/sitemap.ts` and `app/robots.ts`.
  - **Done when:**
    - Lint and build pass.
    - The build lists `/opengraph-image`, `/sitemap.xml` and `/robots.txt`.
    - The built `sitemap.xml` has exactly the 6 absolute URLs.
    - `robots.txt` allows `/` and points to the sitemap.
    - The built image is a 1200×630 PNG.
    - On the dev server, `/opengraph-image` shows the branded card.

- [x] **3. Homepage structured data.**
  - Add the `HairSalon` JSON-LD to `app/page.tsx`.
  - **Done when:**
    - Lint and build pass.
    - The built `/` HTML has exactly one `application/ld+json` script.
    - It parses as JSON with `@type` `HairSalon`, 6 `openingHoursSpecification` entries (Monday omitted), `telephone` `+44 7700 900123`, `priceRange` `€20.00 – €52.00`, and the 2 `sameAs` URLs.
    - No other page has the script.

## Files / areas

- `lib/site.ts` (new).
- `app/layout.tsx`: root metadata.
- `app/services/page.tsx`, `app/barbers/page.tsx`, `app/gallery/page.tsx`, `app/book/page.tsx`, `app/contact/page.tsx`: switch their metadata to `pageMetadata`.
- `app/page.tsx`: the JSON-LD script.
- `app/opengraph-image.tsx`, `app/sitemap.ts`, `app/robots.ts` (new, Next file conventions).
- `README.md`: the Configuration note.
- Reuse: `lib/data/business.ts`, `lib/data/services.ts`, `lib/format.ts`.

## Data / contracts

- `SITE_URL: string`: an absolute origin with no trailing slash, resolved as described in In scope.
  - `NEXT_PUBLIC_SITE_URL` must be referenced literally so that Next inlines it.
  - `VERCEL_PROJECT_PRODUCTION_URL` is read only on the server (metadata, sitemap, robots, JSON-LD), so it is never needed in client bundles.
- `OG_IMAGE`: `{ url: "/opengraph-image", width: 1200, height: 630, alt: "<BUSINESS.name> barbershop" }`. It is relative and resolved against `metadataBase`.
- `pageMetadata(input: { title?: string; description: string; path: string }): Metadata`. `title` is omitted for the root, so the default applies.
- Sitemap entries: `{ url: SITE_URL + path }` for the 6 paths, in the order listed in In scope.
- JSON-LD is a static object built at render time from business, service and hour data. There is no user input.

## Testing

- No test runner is configured, so there are no committed tests. The `SITE_URL` resolution is checked with a throwaway scratch run (env set and unset), as in earlier features.
- No Browser tests command exists. Evidence comes from:
  - lint and build, including the route list;
  - grepping the built HTML for `<title>`, `canonical`, `og:*`, `twitter:*` and `ld+json`;
  - the built `sitemap.xml`, `robots.txt` and image dimensions (`file` or `sips`);
  - a manual look at `/opengraph-image` on the dev server.

## Notes for the AI

- Next shallow-merges `openGraph` and `twitter` per segment. That's why every page uses `pageMetadata` to emit complete objects instead of only overriding `title`.
- Check after Step 1 whether a page-level `openGraph` drops the file-based image. Listing `OG_IMAGE` explicitly in `pageMetadata` avoids depending on that inheritance either way.
- `cacheComponents` is on:
  - `opengraph-image`, `sitemap` and `robots` must be static, with no `new Date()` and no request data.
  - If the build complains about `ImageResponse` under `cacheComponents`, add a `"use cache"` directive or the documented static config. Don't drop the image.
- `ImageResponse` supports only flexbox layout. Keep the card simple: no external fonts, images or network calls.
- `priceRange` is derived from `SERVICES` (min and max `price`). Don't hard-code it.
- Escape `<` in the JSON-LD string exactly as specified. The data is author-controlled, but the escape is the standard safe pattern for inline JSON.
- Implementation note: the sitemap's root entry is `SITE_URL` with no trailing slash (for example `http://localhost:3000`), matching the homepage's rendered canonical URL. All other entries are `SITE_URL + path`.


<!-- blueprint:completion {"schemaVersion":2,"specBytes":9884,"specSha256":"00077ed66ced6513566760cac94ac5e52636d418787347454c2b2b9c0fbcfa6e","branch":"refs/heads/feature/seo-and-metadata","head":"c1f88df581a81dbd886151ba1a280aee44ced378","baseRef":"refs/heads/main","baseCommit":"c1f88df581a81dbd886151ba1a280aee44ced378","sourceTree":"1016113e37f3706c8f29ba0db6d0887c587d7051","landing":"local-merge","absentOptional":[]} -->

## Try it now

Run or do:

Run `npm run dev`, open http://localhost:3000/opengraph-image, then http://localhost:3000/sitemap.xml.

Expected:

The first shows a 1200×630 dark card with "BARBERSHOP" in gold, "Brass & Blade" in large off-white text, a gold rule, "Sharp cuts. Classic craft." and "Barbershop · Book on WhatsApp". The second is an XML list of 6 URLs: `http://localhost:3000`, then `/services`, `/barbers`, `/gallery`, `/book` and `/contact`.

This proves:

Social shares get a branded preview image, and search engines get a sitemap of every public page.
