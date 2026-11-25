"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef, useState, type KeyboardEvent } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import type { GalleryImage } from "@/lib/data/types";
import { cn } from "@/lib/utils";

interface GalleryGridProps {
  images: GalleryImage[];
  /** Grid classes for the tile list, so each page sets its own columns. */
  className?: string;
}

export function GalleryGrid({ images, className }: GalleryGridProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const openerIndex = useRef<number | null>(null);
  const tileRefs = useRef<(HTMLButtonElement | null)[]>([]);

  if (images.length === 0) return null;

  const count = images.length;
  const current = openIndex === null ? null : images[openIndex];

  function open(index: number) {
    openerIndex.current = index;
    setOpenIndex(index);
  }

  function step(delta: 1 | -1) {
    setOpenIndex((i) => (i === null ? i : (i + delta + count) % count));
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      step(1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      step(-1);
    }
  }

  return (
    <>
      <ul className={cn("grid gap-4", className)}>
        {images.map((image, index) => (
          <li key={image.id}>
            <button
              ref={(el) => {
                tileRefs.current[index] = el;
              }}
              type="button"
              onClick={() => open(index)}
              aria-label={`View larger: ${image.alt}`}
              className="group relative block aspect-square w-full cursor-zoom-in overflow-hidden rounded-xl ring-1 ring-foreground/10 focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-none"
            >
              <Image
                src={image.src}
                alt=""
                fill
                sizes="(min-width: 1024px) 33vw, 50vw"
                className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-105 motion-safe:group-focus-visible:scale-105"
              />
            </button>
          </li>
        ))}
      </ul>

      <Dialog open={openIndex !== null} onOpenChange={(isOpen) => !isOpen && setOpenIndex(null)}>
        {current && openIndex !== null ? (
          <DialogContent
            onKeyDown={handleKeyDown}
            onCloseAutoFocus={(event) => {
              // No DialogTrigger is used, so return focus to the tile that opened the lightbox.
              event.preventDefault();
              if (openerIndex.current !== null) tileRefs.current[openerIndex.current]?.focus();
            }}
            className="gap-3 bg-background p-3 sm:max-w-4xl sm:p-4"
          >
            <div className="flex items-center justify-center pt-8">
              <Image
                key={current.id}
                src={current.src}
                alt={current.alt}
                width={1200}
                height={1200}
                sizes="(min-width: 1024px) 1024px, 100vw"
                className="h-auto max-h-[75vh] w-full rounded-lg object-contain"
              />
            </div>
            <div className="flex items-center justify-between gap-4">
              <div className="min-w-0">
                <DialogTitle className="text-base leading-snug">{current.alt}</DialogTitle>
                <DialogDescription>
                  {current.category ? `${current.category} · ` : null}
                  {openIndex + 1} of {count}
                </DialogDescription>
              </div>
              {count > 1 ? (
                <div className="flex shrink-0 gap-2">
                  <Button variant="outline" size="icon-lg" className="size-11" onClick={() => step(-1)} aria-label="Previous image">
                    <ChevronLeft aria-hidden="true" />
                  </Button>
                  <Button variant="outline" size="icon-lg" className="size-11" onClick={() => step(1)} aria-label="Next image">
                    <ChevronRight aria-hidden="true" />
                  </Button>
                </div>
              ) : null}
            </div>
          </DialogContent>
        ) : null}
      </Dialog>
    </>
  );
}
