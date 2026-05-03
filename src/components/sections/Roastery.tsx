import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { ROASTERY_PHOTO } from "@/data/gallery";

const stats = [
  { value: "100%", label: "Italská zrna" },
  { value: "Arabica + Robusta", label: "Klasický blend" },
  { value: "tmavé", label: "Pražení" },
];

export function Roastery() {
  return (
    <section id="prazirna" className="section bg-espresso text-crema overflow-hidden relative">
      <div className="absolute inset-0 grain opacity-15 pointer-events-none" />
      <div className="container-tight relative grid gap-16 md:grid-cols-2 md:gap-20 items-center">
        <div className="md:order-2">
          <Reveal>
            <p className="font-italic-display text-terracotta text-lg">il nostro caffè</p>
            <h2 className="font-display text-4xl md:text-5xl mt-2 leading-tight">
              Káva, kterou pijete u nás
            </h2>
            <p className="mt-6 text-crema/80 text-base md:text-lg leading-relaxed">
              Spolupracujeme s tradiční italskou rodinnou pražírnou, která praží
              zrna stejným způsobem už po několik generací. Žádná kompromisní
              komerce, ale ani módní acidní experimenty — jen klasická italská
              receptura, která se osvědčila stovky tisíc šálků nazpět.
            </p>
            <p className="mt-4 text-crema/70 text-base leading-relaxed">
              Zrna dostáváme každý týden čerstvá. Mleme až do páky, ne dřív.
            </p>

            <div className="mt-10 grid grid-cols-3 gap-4">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="rounded-xl border border-crema/15 p-4 text-center"
                >
                  <div className="font-display text-xl text-gold">{s.value}</div>
                  <div className="text-xs uppercase tracking-wider text-crema/60 mt-1">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-8 text-sm text-crema/50 italic">
              Logo a název pražírny doplníme po finální dohodě s dodavatelem.
            </p>
          </Reveal>
        </div>

        <Reveal className="relative aspect-square rounded-2xl overflow-hidden md:order-1">
          <Image
            src={ROASTERY_PHOTO.src}
            alt={ROASTERY_PHOTO.alt}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
          <div className="absolute inset-0 ring-1 ring-inset ring-crema/10 rounded-2xl" />
        </Reveal>
      </div>
    </section>
  );
}
