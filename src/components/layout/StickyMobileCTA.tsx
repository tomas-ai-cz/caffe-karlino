"use client";

import { useEffect, useState } from "react";
import { Phone } from "lucide-react";
import { site } from "@/data/site";

export function StickyMobileCTA() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`md:hidden fixed inset-x-3 bottom-3 z-30 transition-all duration-300 ${
        show ? "translate-y-0 opacity-100" : "translate-y-full opacity-0 pointer-events-none"
      }`}
    >
      <div className="flex gap-2 p-2 rounded-full bg-espresso shadow-2xl shadow-espresso/30">
        <a
          href="#rezervace"
          className="flex-1 text-center py-3 rounded-full bg-terracotta text-bianco font-medium"
        >
          Rezervovat stůl
        </a>
        <a
          href={site.phoneHref}
          aria-label="Zavolat"
          className="flex items-center justify-center size-12 rounded-full bg-bianco text-espresso"
        >
          <Phone className="size-5" />
        </a>
      </div>
    </div>
  );
}
