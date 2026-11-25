import Link from "next/link";
import { BUSINESS } from "@/lib/data/business";
import { formatHours, formatPlatformName, phoneHref } from "@/lib/format";
import { buildWhatsAppUrl, SHOP_PHONE, WHATSAPP_NUMBER } from "@/lib/whatsapp";

const linkClass =
  "inline-flex min-h-6 items-center rounded-sm text-muted-foreground underline-offset-4 transition-colors hover:text-primary hover:underline focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none";

const headingClass = "text-xs font-semibold tracking-[0.25em] text-primary uppercase";

function NewTab() {
  return <span className="sr-only"> (opens in a new tab)</span>;
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card/60">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-heading text-2xl font-bold">{BUSINESS.name}</p>
          <p className="mt-2 text-sm text-muted-foreground">{BUSINESS.tagline}</p>
        </div>

        <div>
          <h2 className={headingClass}>Contact</h2>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <a href={phoneHref(SHOP_PHONE)} className={linkClass}>
                {SHOP_PHONE}
              </a>
            </li>
            <li>
              <a href={buildWhatsAppUrl(WHATSAPP_NUMBER)} target="_blank" rel="noopener noreferrer" className={linkClass}>
                Message us on WhatsApp
                <NewTab />
              </a>
            </li>
          </ul>
          <address className="mt-4 text-sm text-muted-foreground not-italic">{BUSINESS.address}</address>
          <a href={BUSINESS.mapUrl} target="_blank" rel="noopener noreferrer" className={`${linkClass} mt-2 text-sm`}>
            View on map
            <NewTab />
          </a>
        </div>

        <div>
          <h2 className={headingClass}>Opening hours</h2>
          <dl className="mt-4 space-y-1.5 text-sm">
            {BUSINESS.openingHours.map((entry) => (
              <div key={entry.day} className="flex justify-between gap-4">
                <dt className="text-muted-foreground">{entry.day}</dt>
                <dd>{formatHours(entry)}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div>
          <h2 className={headingClass}>Follow us</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {BUSINESS.socialLinks.map((social) => (
              <li key={social.platform}>
                <a href={social.url} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  {formatPlatformName(social.platform)}
                  <NewTab />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="flex flex-col items-center justify-center gap-2 border-t border-border px-6 py-6 text-xs text-muted-foreground sm:flex-row sm:gap-6">
        <p>© {BUSINESS.name}. All rights reserved.</p>
        <Link href="/privacy" className={linkClass}>
          Privacy Policy
        </Link>
      </div>
    </footer>
  );
}
