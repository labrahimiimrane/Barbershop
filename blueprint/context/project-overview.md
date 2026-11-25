# Barbershop Website - Project Overview

<!-- blueprint:source-hash 04e728099d65e3f2432e81363256942a33f2c4da661c40c459dbc6deb35d52fa -->

> A premium, responsive marketing website for a fictional barbershop. It shows services, barbers, and work, and lets visitors book through a pre-filled WhatsApp message. It is built as a realistic portfolio project.

## Problem

Barbershops need a professional online presence. It should help customers discover services, see the barbers' work, check prices, and book easily. This site presents one fictional shop as if it were built for a real client. It builds trust with its identity, team, and photography, and it makes booking a single WhatsApp step.

## Users

All visitors are anonymous. The site has no accounts and no access tiers.

- **Prospective customers** - want to find a professional barbershop and judge its quality.
- **Price-checkers** - want to explore services, prices, and durations before visiting.
- **Bookers** - want to request an appointment quickly, mostly on mobile.
- **Shop owner (fictional)** - wants to promote the business. Content is edited in local data files, not through an admin UI.

## Usage model

- Public website, reachable by anyone. No authentication.
- No database. Business content lives in local TypeScript data.
- Booking requests leave the site as WhatsApp messages and are never stored server-side.
- Availability is not checked. The shop confirms every booking manually.
- **Non-requirements:** payments, booking dashboard, appointment management, email/SMS notifications.
- **Quality bar:** responsive, accessible, and performance-optimized.

## Features

These follow build-plan order. The **headline feature** is the booking flow (6-9) that hands off to WhatsApp.

**Core website**
1. **Homepage** - hero with name, tagline, and booking CTA; intro; featured services; team preview; gallery preview; testimonials; hours/location; final CTA.
2. **Website Navigation and Footer** - responsive header with nav and booking CTA, mobile menu; footer with contact, hours, location, and social links.
3. **Services and Pricing** - full service list with description, price, duration, featured highlight, and a booking action on each service.
4. **Barber Team Section** - barber profiles with photo, name, role, bio, specialties, and a booking action.
5. **Gallery** - curated responsive image grid with a larger-view (lightbox) experience.

**Appointment booking**
6. **Appointment Booking Form** - choose a service, barber, and preferred date/time; enter name and contact.
7. **Booking Form Validation** - client-side validation of required fields, with clear inline feedback.
8. **WhatsApp Booking Integration** - builds a pre-filled message from the booking and opens `wa.me` with the shop's number. Also adds WhatsApp buttons around the site and a general-inquiry contact.
9. **Booking Confirmation Experience** - a review step before sending, then instructions that the shop must confirm the appointment.

**Business information**
10. **Testimonials Section** - customer reviews with an optional rating.
11. **Contact and Location Section** - contact info, opening hours, address, map (link or embed), and social links.
12. **SEO and Metadata** - per-page titles, descriptions, Open Graph/social metadata, and semantic structure.

**Final improvements**
13. **Responsive Design Optimization** - refine layouts for mobile, tablet, and desktop. The booking form is the priority on small screens.
14. **Animations and Interactions** - subtle transitions and hover effects.
15. **Accessibility and Performance** - keyboard navigation, semantic HTML, image optimization, and loading performance.
16. **Deployment** - configure and ship to Vercel.

Cross-cutting: add loading, empty, and error states where applicable (plan §3).

## Data model

All content is static typed data, for example in `lib/data/*.ts` (the exact location is decided at implementation). No model is persisted at runtime.

> **Lock these shapes in Feature 1.** The homepage previews services, barbers, gallery, testimonials, and business info before their own features are built. Features 3, 4, 5, 6, 8, 10, and 11 reuse the same shapes.

### BusinessInfo (singleton)

- `name` (string)
- `tagline` (string) - hero headline support
- `description` (string) - intro/about text
- `address` (string)
- `mapUrl` (string) - Google Maps link. Embed vs link is a TODO.
- `phone` (string) - display phone
- `whatsappNumber` (string) - international digits only, used in `wa.me` links. It may come from an env var instead (see Deployment).
- `openingHours` (OpeningHours[])
- `socialLinks` (SocialLink[])

### OpeningHours

- `day` (string) - e.g. "Monday", or a day range
- `open` / `close` (string, `HH:mm`) or `closed` (boolean)

### SocialLink

- `platform` (string) - e.g. instagram, facebook
- `url` (string)

### Service

- `id` (string) - stable slug, referenced by the booking form and service CTAs
- `name` (string)
- `description` (string)
- `price` (number) - currency is a TODO
- `durationMinutes` (number)
- `featured` (boolean, optional) - popular/recommended highlight and homepage selection

### Barber

- `id` (string) - stable slug, referenced by the booking form and barber CTAs
- `name` (string)
- `role` (string)
- `bio` (string)
- `specialties` (string[])
- `image` (string) - local path in `public/`, rendered with `next/image`

### GalleryImage

- `id` (string)
- `src` (string) - local path in `public/`
- `alt` (string) - description, also used as alt text
- `category` (string, optional)
- `featured` (boolean, optional) - selection for the homepage preview. This field is derived; the plan only says "selected work".

### Testimonial

- `id` (string)
- `customerName` (string)
- `text` (string)
- `rating` (number 1-5, optional)

### BookingRequest (client-only form state, never stored)

- `serviceId` (string -> Service.id)
- `barberId` (string -> Barber.id) - a "no preference" option is a TODO
- `date` (string, ISO `YYYY-MM-DD`)
- `time` (string, `HH:mm`)
- `customerName` (string)
- `contact` (string) - phone and/or email is a TODO
- Serialized into a WhatsApp message: `https://wa.me/<whatsappNumber>?text=<encoded message>`

## Tech stack

- **Next.js (App Router)** - framework and routing
- **TypeScript** - typed content data and components
- **Tailwind CSS** - styling
- **Lucide React** - icons
- **Reusable React components** - consistent buttons, cards, and sections
- **React form handling with client-side validation** - booking form
- **Next.js Image** - optimized local photography
- **WhatsApp click-to-chat links** - booking and inquiry handoff
- **Vercel** - hosting

## Monetization

Not in v1. This is a portfolio piece. Paid maintenance, content updates, a real booking system, and SEO work are possible future services, out of scope here.

## UI/UX

Premium, modern barbershop aesthetic:

- Dark, elegant palette with one refined accent color.
- Bold, distinctive identity with strong typography and clear hierarchy.
- High-quality photography.
- Generous spacing and clean layouts.
- Subtle animations and hover states.
- Consistent buttons, cards, and section styling.

Nav: Home · Services · Barbers · Gallery · Contact · Book Appointment (CTA).

Likely routes (whether these are pages or homepage anchors is a TODO):

- `/` - homepage sections, in the order listed in Feature 1
- `/services` - full services and pricing
- `/barbers` - team profiles
- `/gallery` - full gallery with lightbox
- `/contact` - contact, hours, and map
- `/book` - booking form -> review -> WhatsApp -> confirmation instructions

Booking UX: a simple form, clear service and barber selection, a date/time picker, helpful validation messages, and an explicit note that the shop must confirm the appointment. Service and barber CTAs should deep-link with a preselection, for example `/book?service=<id>`. This is derived from the plan's "booking action for each service".

## Deployment

- **Host:** Vercel. Default Next.js output.
- **Build / start:** `npm run build` / `npm run start`
- **Env vars:** optional WhatsApp business number. The name is undecided. Because it is used in client-side links, it would need a `NEXT_PUBLIC_` prefix.
- **Storage:** local static images in `public/`. No database.
- **Domain:** Vercel URL first; a custom domain is optional.

## Open questions

> Resolve these in the plans, then re-run `/overview`.

- **Pages vs sections:** the nav lists Services/Barbers/Gallery/Contact/Book, but build items 4 and 11 say "Section". Are these separate routes, homepage anchors, or both?
- **Build order dependency:** Feature 1 (Homepage) previews services, team, gallery, and testimonials before Features 3, 4, 5, and 10 exist. It also needs nav and footer (2). Decide whether Feature 1 builds lightweight previews on the shared data, or whether the homepage should come later.
- **Footer vs Contact overlap:** Feature 2's footer and Feature 11 both show contact, hours, location, and socials. Is the content shared, with Feature 11 adding the map?
- **Confirmation timing:** plan §3 asks for a confirmation step *before* submitting. Build item 9 describes instructions *after* opening WhatsApp. This overview assumes both; please confirm.
- **WhatsApp buttons site-wide / general inquiry** (plan §3) have no build item of their own. They are folded into Feature 8 here.
- **Loading/empty/error states** (plan §3) have no build item. This overview treats them as cross-cutting.
- **Booking details:** which contact field (phone, email, or either)? Is there a "no preference" barber option? Should date/time be constrained to opening hours and future dates? What are the time slot granularity, currency, and price format?
- **Map:** embedded Google Map or link only?
- **Gallery categories:** the field is optional. Is category filtering wanted, or is it metadata only?
- **Brand:** the fictional shop name, tagline, accent color, and photo sourcing/licensing are not defined.
- **WhatsApp env var:** env var or hard-coded data, and which name?
- **Feature 16 (Deployment)** is closer to a release chore than a product feature. Keep it, or deploy earlier as a preview?
