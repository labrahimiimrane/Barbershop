This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Configuration

Copy `.env.example` to `.env.local` and fill in your values for local development (`.env.local` is Git-ignored). For production, set the same variables in your Vercel project settings.

- `NEXT_PUBLIC_WHATSAPP_NUMBER` (optional): the shop's WhatsApp number used by every booking and chat link, in international format (for example `447700900123` or `+44 7700 900123`). It is read at build time. When it is unset or doesn't contain 7–15 digits, the number in `lib/data/business.ts` is used.
- `NEXT_PUBLIC_SITE_URL` (optional): the public site address used for canonical URLs, social previews, the sitemap, and structured data (for example `https://brassandblade.example`). When unset, Vercel's production URL (`VERCEL_PROJECT_PRODUCTION_URL`, set automatically) is used, and `http://localhost:3000` in local builds.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
