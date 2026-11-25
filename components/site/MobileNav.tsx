"use client";

import Link from "next/link";
import { Menu } from "lucide-react";
import type { ReactNode } from "react";
import { buttonVariants } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { NAV_LINKS } from "@/lib/navigation";
import { cn } from "@/lib/utils";

interface MobileNavProps {
  /** Booking CTA, rendered by the server header. */
  children: ReactNode;
}

export function MobileNav({ children }: MobileNavProps) {
  return (
    <Sheet>
      <SheetTrigger aria-label="Open menu" className={cn(buttonVariants({ variant: "ghost", size: "icon-lg" }), "size-11 lg:hidden")}>
        <Menu aria-hidden="true" className="size-6" />
      </SheetTrigger>
      <SheetContent side="right" className="gap-0 px-6 pt-16 pb-8">
        <SheetTitle className="sr-only">Menu</SheetTitle>
        <nav aria-label="Mobile">
          <ul className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <SheetClose asChild>
                  <Link
                    href={link.href}
                    className="block border-b border-border py-4 font-heading text-2xl font-semibold transition-colors hover:text-primary focus-visible:text-primary focus-visible:outline-none"
                  >
                    {link.label}
                  </Link>
                </SheetClose>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-8">
          {/* Close the sheet on navigation, like the nav links above. */}
          <SheetClose asChild>{children}</SheetClose>
        </div>
      </SheetContent>
    </Sheet>
  );
}
