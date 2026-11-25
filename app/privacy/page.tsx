import type { Metadata } from "next";
import type { ReactNode } from "react";
import { BUSINESS } from "@/lib/data/business";
import { phoneHref } from "@/lib/format";
import { SHOP_PHONE } from "@/lib/whatsapp";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description: `How ${BUSINESS.name} handles your booking details: no accounts, no cookies, no tracking, and bookings sent only by WhatsApp.`,
  path: "/privacy",
});

// A constant on purpose: cacheComponents forbids reading the clock during prerender.
const LAST_UPDATED = "25 November 2026";

const linkClass =
  "rounded-sm text-primary underline underline-offset-4 hover:text-primary/80 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none";

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="mt-10">
      <h2 id={id} className="font-heading text-2xl font-semibold">
        {title}
      </h2>
      <div className="mt-3 space-y-3 leading-relaxed text-muted-foreground">{children}</div>
    </section>
  );
}

export default function PrivacyPage() {
  return (
    <main id="main" tabIndex={-1} className="flex-1 px-6 py-16 focus:outline-none sm:py-24">
      <article className="mx-auto max-w-2xl">
        <header className="text-center">
          <p className="text-xs font-semibold tracking-[0.3em] text-primary uppercase">Your data</p>
          <h1 className="mt-3 font-heading text-4xl font-bold sm:text-5xl">Privacy Policy</h1>
          <p className="mt-4 text-sm text-muted-foreground">Last updated: {LAST_UPDATED}</p>
        </header>

        <Section id="who" title="Who we are">
          <p>
            This website belongs to {BUSINESS.name}, a barbershop at {BUSINESS.address}. If you have any question about
            your data, call us on{" "}
            <a href={phoneHref(SHOP_PHONE)} className={linkClass}>
              {SHOP_PHONE}
            </a>{" "}
            or send us a WhatsApp message.
          </p>
        </Section>

        <Section id="collect" title="What we collect">
          <p>
            The booking form asks for the service, barber, date and time you would like, plus your name and phone
            number. That is the only personal information this website asks for.
          </p>
          <p>
            There are no user accounts and no database, and the website has no server that receives or stores your form
            entries.
          </p>
        </Section>

        <Section id="booking" title="How booking works">
          <p>
            Your booking details stay in your browser until you press <strong>Send on WhatsApp</strong>. That opens
            WhatsApp with a pre-filled message to the shop, and nothing is sent until you choose to send it.
          </p>
          <p>
            Once sent, the message is handled by WhatsApp (Meta) under its own privacy policy. We use it only to arrange
            and confirm your appointment.
          </p>
        </Section>

        <Section id="cookies" title="Cookies and tracking">
          <p>
            This website sets no cookies and uses no analytics, advertising or tracking scripts. Fonts and images are
            served from the website itself, not from third parties.
          </p>
        </Section>

        <Section id="hosting" title="Hosting">
          <p>
            The website is hosted on Vercel. Like any web host, Vercel may keep standard technical logs, such as your IP
            address and browser type, to keep the service secure and reliable.
          </p>
        </Section>

        <Section id="links" title="Third-party links">
          <p>
            Links to Google Maps, Instagram, Facebook and WhatsApp open those services, which handle your data under
            their own privacy policies.
          </p>
        </Section>

        <Section id="rights" title="Your rights">
          <p>
            You can ask us to delete your booking messages at any time by phone or WhatsApp. You can also delete the
            chat on your side in WhatsApp.
          </p>
        </Section>

        <Section id="changes" title="Changes to this policy">
          <p>If we change how the website handles your data, we will update this page and the date at the top.</p>
        </Section>

        <p className="mt-12 rounded-lg bg-card p-4 text-sm text-muted-foreground ring-1 ring-foreground/10">
          {BUSINESS.name} is a fictional business created for a portfolio project. This policy is an example and is not
          legal advice.
        </p>
      </article>
    </main>
  );
}
