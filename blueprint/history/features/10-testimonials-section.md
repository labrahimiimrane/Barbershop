# Feature: Testimonials Section

**From build-plan:** feature 10
**Build attempt:** 1
**Branch:** feature/testimonials-section
**Status:** verified

## Goal

Feature 1 already built the homepage's "What our clients say" section: customer name, quote, and an optional star rating, with a screen-reader equivalent. This feature makes that section sturdier and more convincing:

- Ratings outside the 1–5 contract can't render broken stars.
- The section gets a stable `#reviews` anchor.
- The sample set grows from 3 to 6 reviews covering the shop's range of services.

No new page.

## In scope

- **Rating normalization.** A pure `normalizeRating(rating?: number): number | null` in `lib/format.ts`.
  - It rounds to the nearest integer.
  - It returns `null` when the input is missing, not finite, or outside 1–5 after rounding.
  - The `Testimonials` component renders stars and the "Rated N out of 5" sr-only text only when the result isn't `null`.
- **Anchor.** The testimonials `<section>` gets `id="reviews"`. The existing global `scroll-padding-top` keeps the heading below the sticky header. There is no nav change.
- **Layout for 6 cards.** The grid becomes 1 column on mobile, 2 from `md`, and 3 from `lg`. Cards keep equal height, so the quote fills the space and the name sits at the bottom.
- **Three more sample testimonials** in `lib/data/testimonials.ts`, following the existing `Testimonial` shape, with unique slug ids and fictional initials-style names. Together the six reviews cover:
  - fades (existing, Daniel R.);
  - atmosphere and WhatsApp booking (existing, Sam K.);
  - beard work (existing, Oliver M., no rating);
  - a hot towel shave with Marco (new, rating 5);
  - a kids cut, from a parent's point of view (new, rating 5);
  - a classic Signature Cut (new, rating 4).

  Every review mentions only services and barbers that exist in the data.

## Out of scope

- A `/reviews` page, a nav entry, or a "Read all reviews" link.
- An aggregate or average rating, review counts, review dates, or schema.org `Review` markup (structured data belongs with SEO in Feature 12).
- A carousel, slider, or animation (Feature 14).
- Collecting reviews from visitors, or any external review source.
- Adding a test runner.

## Build loop

- `workflow.stepReview` is `feature`. Build both steps in `/implement`, then review the finished feature as a whole.
- `workflow.checkpointCommits` is `disabled`, so there are no checkpoint commits. `/complete` creates the single feature commit on `feature/testimonials-section`.
- After each step, run `npm run lint` and `npm run build`. Both must pass.
- This is static, author-controlled content with no personal-data flow or external side effect, so independent review is not expected under `when-sensitive`.

## Build steps

- [x] **1. Rating normalization and anchor.**
  - Add `normalizeRating` to `lib/format.ts` and use it in `components/home/Testimonials.tsx`.
  - Add `id="reviews"` to the section.
  - Update the grid classes.
  - **Done when:**
    - Lint and build pass.
    - A scratch run of the real `normalizeRating` (outside the repo, as in earlier features) returns:
      - `5 → 5`, `4.4 → 4`, `4.6 → 5`, `1 → 1`;
      - `null` for `0`, `6`, `-1`, `NaN`, `Infinity` and `undefined`.
    - The built `/` HTML has `id="reviews"` on the testimonials section.

- [x] **2. Six sample testimonials.**
  - Add the three new entries to `lib/data/testimonials.ts`.
  - **Done when:**
    - Lint and build pass.
    - The built `/` HTML shows 6 testimonial cards. 5 have a "Rated N out of 5" text (four "5", one "4"), and Oliver M.'s has none.
    - Every barber or service named in a quote exists in `BARBERS` or `SERVICES`.
    - On the dev server the grid is 1, 2 and 3 columns at 375, 768 and 1280px.

## Files / areas

- `lib/format.ts`: add `normalizeRating`.
- `components/home/Testimonials.tsx`: use `normalizeRating`, add `id="reviews"`, change the grid classes.
- `lib/data/testimonials.ts`: add three entries.
- No other files change.

## Data / contracts

- The `Testimonial` shape is unchanged: `{ id: string; customerName: string; text: string; rating?: number }`. `rating` is an integer from 1 to 5 by contract, and `normalizeRating` guards rendering against data that breaks it.
- `normalizeRating(rating?: number): number | null`, as defined in In scope.
- `#reviews` is a stable homepage URL fragment, like `#services`, `#barbers`, `#gallery` and `#contact`.

## Testing

- No test runner is configured, so there are no committed tests. Step 1 evidence for `normalizeRating` is a throwaway scratch run of the real module.
- No Browser tests command exists. Evidence comes from lint, build, the testimonial count and rating text grepped from the built `/` HTML, and a manual dev-server check of the grid at three widths.

## Notes for the AI

- Keep `Testimonials` a server component.
- The empty-array behaviour stays as it is: the section returns `null`.
- Quotes are author-controlled static text rendered as React text.
- Keep the new quotes short, at most about 25 words, so the cards stay balanced in a 3-column row.


<!-- blueprint:completion {"schemaVersion":2,"specBytes":5121,"specSha256":"975ad1e0d5269d4e324fbbc864ac2ae4c3acc6711a82e6f75399b631c730c219","branch":"refs/heads/feature/testimonials-section","head":"ebb2e45a4204f8f2537a8ad6cfa9e531ab61e5af","baseRef":"refs/heads/main","baseCommit":"ebb2e45a4204f8f2537a8ad6cfa9e531ab61e5af","sourceTree":"e22f5b6b7271dae44265ae7551bce6f11a15a975","landing":"local-merge","absentOptional":[]} -->

## Try it now

Run or do:

Run `npm run dev` and open http://localhost:3000/#reviews at desktop width.

Expected:

The page jumps to "What our clients say" with the heading just below the sticky header. Six review cards sit in two rows of three. Five show stars; Oliver M.'s card has none, and Marcus L.'s shows 4 of 5 stars.

This proves:

The testimonials section can be linked to directly and shows all six reviews, with ratings only where they're valid.
