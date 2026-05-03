"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

const links = [
  { href: "#o-nas", label: "O nás" },
  { href: "#prazirna", label: "Pražírna" },
  { href: "#menu", label: "Menu" },
  { href: "#galerie", label: "Galerie" },
  { href: "#kontakt", label: "Kontakt" },
];

const ctaClass =
  "inline-flex items-center justify-center rounded-full bg-terracotta hover:bg-terracotta/90 text-bianco font-medium px-5 h-9 text-sm transition-colors";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-all duration-300",
        scrolled
          ? "bg-crema/85 backdrop-blur-md border-b border-border/60 py-3"
          : "bg-transparent py-5"
      )}
    >
      <div className="container-tight flex items-center justify-between">
        <Link
          href="#hero"
          className="flex flex-col leading-none"
          aria-label={`${site.name} — domů`}
        >
          <span className="font-display text-xl md:text-2xl tracking-tight text-espresso">
            {site.name}
          </span>
          <span className="font-italic-display text-xs text-terracotta -mt-0.5">
            caffè all&rsquo;italiana
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-espresso/80 hover:text-terracotta transition-colors"
            >
              {l.label}
            </a>
          ))}
          <a href="#rezervace" className={ctaClass}>
            Rezervovat
          </a>
        </nav>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger
            aria-label="Otevřít menu"
            className={cn(
              buttonVariants({ variant: "ghost", size: "icon" }),
              "md:hidden size-10 text-espresso"
            )}
          >
            <Menu className="size-6" />
          </SheetTrigger>
          <SheetContent side="right" className="bg-crema border-border/60 w-[300px]">
            <SheetTitle className="sr-only">Navigace</SheetTitle>
            <div className="flex flex-col gap-2 px-6 pt-12">
              <span className="font-display text-2xl text-espresso mb-2">
                {site.name}
              </span>
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="py-3 text-lg text-espresso border-b border-border/40 hover:text-terracotta transition-colors"
                >
                  {l.label}
                </a>
              ))}
              <a
                href="#rezervace"
                onClick={() => setOpen(false)}
                className={cn(ctaClass, "mt-6 h-11")}
              >
                Rezervovat stůl
              </a>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
