# Brass & Blade

**Sharp cuts. Classic craft.**

**Live site:** [brass-blade-barbershop.vercel.app](https://brass-blade-barbershop.vercel.app)

Brass & Blade is a premium, responsive website for a neighbourhood barbershop. It's built as a portfolio project, designed and engineered as if for a real client.

Visitors can:

- browse services and prices;
- meet the barbers;
- look through the gallery;
- find the shop.

Booking takes a few taps. The visitor fills in a short form, reviews it, and sends the request as a pre-filled WhatsApp message. The shop then confirms the appointment by hand. There is no backend or database: every page is static, and booking is a WhatsApp handoff.

> Brass & Blade, its barbers, address and reviews are fictional. The phone and WhatsApp number is real, so booking and chat messages sent from the site reach a real WhatsApp account. The photos are Unsplash stock images (see [Credits](#credits)).

## Key features

### Pages

- **Home:** a hero with a booking call to action, an introduction, popular services, the team, a gallery preview, testimonials, opening hours, and location.
- **Services & Pricing:** every service with its description, price, duration, and a "Popular" badge.
- **Barbers:** profiles with photo, role, bio, specialties, and a per-barber booking link.
- **Gallery:** a responsive photo grid with a keyboard-accessible lightbox. It supports Previous and Next, the arrow keys, and Esc.
- **Contact & Location:** phone, WhatsApp chat, address with a Google Maps link, opening hours, and social links.
- **Book an Appointment:** the booking flow below.

### Booking flow

- **Prefill.** `/book?service=<id>&barber=<id>` preselects a service or barber. Every Book button on the site uses it.
- **Time slots.** 30-minute slots within each day's opening hours. Closed days and times that have already passed today are excluded.
- **Validation.** Inline errors, an announced error summary, and focus moved to the first invalid field.
- **Review, send, confirm.** The visitor reviews the request, then a WhatsApp message with every detail is generated. A confirmation screen explains that the shop still has to confirm the appointment.

### Quality

- **Responsive:** checked at 375, 768 and 1280px, with no sideways scrolling and 44px tap targets on mobile.
- **Accessible:**
  - zero axe-core violations for WCAG 2.2 A/AA across every page and the key interactive states;
  - full keyboard support and a skip link;
  - focus that moves into and back out of overlays.
- **Motion:** subtle CSS animation and hover effects that switch off when the visitor's system asks for reduced motion.
- **SEO:**
  - per-page titles and descriptions, and canonical URLs;
  - Open Graph and Twitter cards, with a generated 1200×630 share image;
  - `sitemap.xml` and `robots.txt`;
  - `HairSalon` JSON-LD structured data.
- **Performance:**
  - every route is prerendered as static HTML;
  - the hero image loads with high priority and all other images lazily;
  - cumulative layout shift stays under 0.1.

## Tech stack

| Area | Technology |
| --- | --- |
| Framework | [Next.js](https://nextjs.org) 16 (App Router, `cacheComponents`) |
| UI | [React](https://react.dev) 19, [shadcn/ui](https://ui.shadcn.com) components on [Radix](https://www.radix-ui.com), [Lucide](https://lucide.dev) icons |
| Language | TypeScript 5 (strict) |
| Styling | [Tailwind CSS](https://tailwindcss.com) v4, `tw-animate-css` |
| Next.js built-ins | `next/image`, `next/font` (Geist, Playfair Display), `next/og` (share image and favicon) |
| Testing | [Playwright](https://playwright.dev) (Chromium), [axe-core](https://github.com/dequelabs/axe-core) |
| Linting | ESLint (`eslint-config-next`) |
| Hosting | [Vercel](https://vercel.com) |

## Screenshots

### Home

![Homepage hero: "Brass & Blade" in large serif type over a dark brick-walled barbershop, with a gold Book appointment button](docs/screenshots/home-desktop.jpg)

### Services & Pricing

![Services & Pricing page: dark cards with prices, durations, "Popular" badges, and gold Book buttons](docs/screenshots/services-desktop.png)

### Barbers

![Meet the Barbers page: three barber profile cards with working-shot photos](docs/screenshots/barbers-desktop.jpg)

### Gallery lightbox

![Gallery lightbox open on a fade haircut photo, with caption, "1 of 6" counter, and previous/next buttons](docs/screenshots/gallery-lightbox-desktop.jpg)

### Booking review step

![Booking review step summarising service, barber, date, time, name and phone, with Edit details and Send on WhatsApp buttons](docs/screenshots/booking-review-desktop.png)

### Mobile menu

<img src="docs/screenshots/home-mobile.png" alt="Mobile view at 390px with the slide-out menu open: Home, Services, Barbers, Gallery, Contact and a Book appointment button" width="320" />

## Getting started

**Prerequisites:** [Node.js](https://nodejs.org) 20.9 or newer (required by Next.js 16), and npm.

```bash
git clone <this-repo-url>
cd barbershop
npm install
cp .env.example .env.local   # then edit the values (optional)
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server on port 3000. |
| `npm run build` | Create a production build. Every route is prerendered as static. |
| `npm run start` | Serve the production build. |
| `npm run lint` | Run ESLint. |
| `npm run test:browser` | Run the Playwright browser tests. They build the app and serve it on port 3100. |

To install the Playwright browser on a fresh machine, run `npx playwright install chromium` once.

## Configuration

Copy `.env.example` to `.env.local` and fill in your values for local development. `.env.local` is Git-ignored. For production, set the same variables in your Vercel project settings.

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Optional | The shop's number. It sets every WhatsApp booking and chat link, and the phone number shown in the footer, on the Contact and Privacy pages, and in the structured data (with its tap-to-call link). Use international format, for example `+44 7700 900123`; spaces are kept for display. It's read at build time. If it's unset or doesn't contain 7–15 digits, the `phone` and `whatsappNumber` in `lib/data/business.ts` are used. |
| `NEXT_PUBLIC_SITE_URL` | Optional | The public site address used for canonical URLs, social previews, the sitemap, and structured data, for example `https://brass-blade-barbershop.vercel.app`. Set it in Vercel to the address visitors use. If it's unset, Vercel's automatic production URL (`VERCEL_PROJECT_PRODUCTION_URL`) is used, which can be a different generated domain from the one you share, or `http://localhost:3000` in local builds. |

Both values are public: they're inlined into the site. Shop content such as services, barbers, gallery, testimonials, hours and address lives in typed data files under `lib/data/`.

## Project structure

```text
app/                 Routes (/, /services, /barbers, /gallery, /book, /contact),
                     root layout, share image, favicon, sitemap, robots
components/
  home/              Homepage sections
  booking/           Booking form, review, and confirmation steps
  services/          Service card
  barbers/           Barber card
  gallery/           Gallery grid and lightbox
  site/              Header, mobile menu, footer, shared links
  ui/                shadcn/ui primitives
lib/
  data/              Typed site content (business, services, barbers, gallery, testimonials)
  booking.ts         Time slots, validation, booking message
  whatsapp.ts        WhatsApp link and number configuration
  site.ts            Site URL and shared page metadata
e2e/                 Playwright tests
public/images/       Photos (with CREDITS.md)
docs/screenshots/    README screenshots
```

## Testing

`npm run test:browser` runs the Playwright suite against a production build. It covers:

- **Smoke:** the homepage loads and the header navigation works.
- **Responsive:** all 6 pages at 375, 768 and 1280px, checking for sideways scrolling, with screenshots saved to `test-results/responsive/`. Tap targets are checked at 375px, along with the mobile menu and lightbox controls.
- **Motion:** smooth scrolling and the hero entrance animation, both with and without reduced motion.
- **Accessibility:** axe-core scans (WCAG 2.2 A/AA) of every page at two widths, plus the open menu, the open lightbox, booking errors and the booking review.
- **Keyboard:** the skip link, header navigation order and focus visibility, the mobile menu, the lightbox, and the booking form tab order.
- **Performance:** image-loading priorities and cumulative layout shift.

## Deployment

The site deploys to [Vercel](https://vercel.com) with the default Next.js settings:

1. Import the repository in Vercel.
2. Keep the default build command (`npm run build`) and output.
3. In **Project Settings → Environment Variables**, set `NEXT_PUBLIC_SITE_URL` to the address visitors use, for example `https://brass-blade-barbershop.vercel.app`. Without it, canonical URLs, share previews and the sitemap fall back to Vercel's automatic production URL, which can be a different domain. Optionally, also set `NEXT_PUBLIC_WHATSAPP_NUMBER`, for example `+44 7700 900123`.
4. Deploy. Every route is static, so no server-side configuration or database is needed.

## Credits

- **Photos:** [Unsplash](https://unsplash.com), used under the [Unsplash License](https://unsplash.com/license). Photographers and source links are listed in [`public/images/CREDITS.md`](public/images/CREDITS.md). The people pictured are stock models, not the fictional barbers.
- **Brand and content:** Brass & Blade, its staff, address and reviews are invented for this portfolio project. The contact number is real.
