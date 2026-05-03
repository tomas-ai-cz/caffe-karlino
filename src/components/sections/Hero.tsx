import Image from "next/image";
import { HERO_PHOTO } from "@/data/gallery";
import { site } from "@/data/site";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-[100svh] flex items-end overflow-hidden"
    >
      <Image
        src={HERO_PHOTO.src}
        alt={HERO_PHOTO.alt}
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-espresso/40 via-espresso/30 to-espresso/85" />
      <div className="absolute inset-0 grain opacity-30 mix-blend-overlay" />

      <div className="relative container-tight pb-16 md:pb-24 pt-32 text-bianco">
        <p className="font-italic-display text-terracotta text-lg md:text-xl mb-3">
          benvenuti a Karlino
        </p>
        <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[1.05] max-w-4xl">
          {site.tagline.split(" ").slice(0, 3).join(" ")}{" "}
          <span className="font-italic-display italic text-gold">
            {site.tagline.split(" ").slice(3).join(" ")}
          </span>
        </h1>
        <p className="mt-6 max-w-xl text-base md:text-lg text-crema/90">
          Žádná kyselost. Žádné módní výstřelky. Jen poctivé italské espresso,
          brunch a místo, kde má smysl strávit hodinu i celé dopoledne.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <a
            href="#rezervace"
            className="inline-flex items-center justify-center rounded-full bg-terracotta hover:bg-terracotta/90 text-bianco font-medium px-7 h-12 text-base transition-colors"
          >
            Rezervovat stůl
          </a>
          <a
            href="#menu"
            className="inline-flex items-center justify-center rounded-full border border-crema/40 bg-transparent text-crema hover:bg-crema/10 px-7 h-12 text-base font-medium transition-colors"
          >
            Prohlédnout menu
          </a>
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-crema/60 text-xs hidden md:flex flex-col items-center gap-1">
        <span className="font-italic-display">scroll</span>
        <div className="w-px h-10 bg-crema/40 animate-pulse" />
      </div>
    </section>
  );
}
