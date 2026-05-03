"use client";

import * as React from "react";
import Image from "next/image";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Reveal } from "@/components/Reveal";
import { GALLERY } from "@/data/gallery";
import { ChevronLeft, ChevronRight } from "lucide-react";

export function Gallery() {
  const [open, setOpen] = React.useState(false);
  const [index, setIndex] = React.useState(0);

  const openAt = (i: number) => {
    setIndex(i);
    setOpen(true);
  };

  const prev = React.useCallback(
    () => setIndex((i) => (i - 1 + GALLERY.length) % GALLERY.length),
    []
  );
  const next = React.useCallback(
    () => setIndex((i) => (i + 1) % GALLERY.length),
    []
  );

  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, prev, next]);

  const current = GALLERY[index];

  return (
    <section id="galerie" className="section">
      <div className="container-tight">
        <Reveal className="text-center max-w-2xl mx-auto">
          <p className="font-italic-display text-terracotta text-lg">la galleria</p>
          <h2 className="font-display text-4xl md:text-5xl mt-2 leading-tight">
            U nás v Karlině
          </h2>
          <p className="mt-4 text-espresso/70">
            Pár pohledů do našeho prostoru. Skutečné fotky doplníme po otevření.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {GALLERY.map((p, i) => (
            <Reveal key={p.src} delay={i * 0.05}>
              <button
                type="button"
                onClick={() => openAt(i)}
                className={`group relative w-full overflow-hidden rounded-xl ring-1 ring-border/50 hover:ring-terracotta/60 transition-all ${
                  p.height > p.width ? "aspect-[3/4] md:row-span-2" : "aspect-[4/3]"
                }`}
                aria-label={`Otevřít fotku: ${p.alt}`}
              >
                <Image
                  src={p.src}
                  alt={p.alt}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          showCloseButton
          className="bg-espresso border-espresso/40 p-0 max-w-5xl w-[95vw] overflow-hidden"
        >
          <DialogTitle className="sr-only">{current.alt}</DialogTitle>
          <div className="relative aspect-[4/3] bg-nero">
            <Image
              src={current.src}
              alt={current.alt}
              fill
              sizes="90vw"
              className="object-contain"
            />
            <button
              type="button"
              onClick={prev}
              aria-label="Předchozí fotka"
              className="absolute left-3 top-1/2 -translate-y-1/2 size-11 rounded-full bg-espresso/70 hover:bg-terracotta text-crema flex items-center justify-center transition-colors"
            >
              <ChevronLeft className="size-5" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Další fotka"
              className="absolute right-3 top-1/2 -translate-y-1/2 size-11 rounded-full bg-espresso/70 hover:bg-terracotta text-crema flex items-center justify-center transition-colors"
            >
              <ChevronRight className="size-5" />
            </button>
          </div>
          <div className="px-5 py-3 flex items-center justify-between text-xs text-crema/60">
            <span>{current.alt}</span>
            <span>
              {index + 1} / {GALLERY.length} · foto: {current.credit}
            </span>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
