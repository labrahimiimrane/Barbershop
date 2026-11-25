import type { Metadata } from "next";
import { BUSINESS } from "@/lib/data/business";

const LOCAL_URL = "http://localhost:3000";

/** Origin of an absolute http(s) URL, or null when the value isn't one. */
function httpOrigin(value: string | undefined): string | null {
  if (!value) return null;
  try {
    const url = new URL(value.trim());
    return url.protocol === "http:" || url.protocol === "https:" ? url.origin : null;
  } catch {
    return null;
  }
}

function resolveSiteUrl(configured: string | undefined, vercelHost: string | undefined): string {
  const fromEnv = httpOrigin(configured);
  if (fromEnv) return fromEnv;
  const host = vercelHost?.trim();
  if (host) return httpOrigin(`https://${host}`) ?? LOCAL_URL;
  return LOCAL_URL;
}

/**
 * Public site origin (no trailing slash): NEXT_PUBLIC_SITE_URL, else Vercel's production URL,
 * else localhost. Used for metadataBase, canonical URLs, the sitemap, and structured data.
 */
export const SITE_URL = resolveSiteUrl(
  process.env.NEXT_PUBLIC_SITE_URL,
  process.env.VERCEL_PROJECT_PRODUCTION_URL,
);

export const DEFAULT_TITLE = `${BUSINESS.name} Barbershop`;

/** The shared, generated share image (app/opengraph-image.tsx). Relative to metadataBase. */
export const OG_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: `${BUSINESS.name} barbershop`,
};

/** Complete per-page metadata: Next shallow-merges openGraph/twitter, so pages emit full objects. */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title?: string;
  description: string;
  path: string;
}): Metadata {
  const fullTitle = title ? `${title} | ${BUSINESS.name}` : DEFAULT_TITLE;
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: BUSINESS.name,
      locale: "en_GB",
      url: path,
      title: fullTitle,
      description,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [OG_IMAGE.url],
    },
  };
}
