import type { Metadata } from "next";
import Link from "next/link";
import { BookingLink } from "@/components/site/BookingLink";
import { buttonVariants } from "@/components/ui/button";
import { NAV_LINKS } from "@/lib/navigation";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Page not found",
};

const linkClass =
  "inline-flex min-h-6 items-center rounded-sm text-muted-foreground underline-offset-4 transition-colors hover:text-primary hover:underline focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none";

export default function NotFound() {
  return (
    <main id="main" tabIndex={-1} className="flex flex-1 items-center px-6 py-16 focus:outline-none sm:py-24">
      <div className="mx-auto max-w-xl text-center">
        <p className="text-xs font-semibold tracking-[0.3em] text-primary uppercase">404</p>
        <h1 className="mt-3 font-heading text-4xl font-bold sm:text-5xl">Page not found</h1>
        <p className="mt-4 text-muted-foreground">
          Sorry, the page you&apos;re looking for doesn&apos;t exist or has moved. Let&apos;s get you back in the chair.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className={cn(buttonVariants({ size: "lg", variant: "outline" }), "h-12 px-6 text-sm font-semibold tracking-wide uppercase")}
          >
            Back to home
          </Link>
          <BookingLink />
        </div>

        <nav aria-label="Popular pages" className="mt-10">
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
            {NAV_LINKS.filter((link) => link.href !== "/").map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={linkClass}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </main>
  );
}
