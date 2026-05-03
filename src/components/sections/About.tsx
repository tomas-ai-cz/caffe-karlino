import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { ABOUT_PHOTO } from "@/data/gallery";
import { Coffee, Laptop, Wine } from "lucide-react";

const features = [
  {
    icon: Coffee,
    title: "Italská škola kávy",
    text:
      "Tmavě pražená zrna, hluboká crema, ani stopa po kyselosti. Tak, jak ji znají v Římě a Miláně.",
  },
  {
    icon: Laptop,
    title: "Klid na práci a schůzky",
    text:
      "Stabilní wi-fi, zásuvky u stolů, příjemná akustika. Ideální pro práci s notebookem nebo tichou business schůzku.",
  },
  {
    icon: Wine,
    title: "Od espressa po prosecco",
    text:
      "Začněte ráno cappuccinem, pokračujte brunchem a večer zakončete sklenkou italského vína nebo Aperolem.",
  },
];

export function About() {
  return (
    <section id="o-nas" className="section">
      <div className="container-tight grid gap-16 md:grid-cols-2 md:gap-20 items-center">
        <Reveal className="relative aspect-[4/5] rounded-2xl overflow-hidden">
          <Image
            src={ABOUT_PHOTO.src}
            alt={ABOUT_PHOTO.alt}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
          <div className="absolute inset-0 ring-1 ring-inset ring-espresso/10 rounded-2xl" />
        </Reveal>

        <div>
          <Reveal>
            <p className="font-italic-display text-terracotta text-lg">la nostra storia</p>
            <h2 className="font-display text-4xl md:text-5xl mt-2 leading-tight">
              Káva, jak ji <span className="font-italic-display italic">opravdu</span> dělají v Itálii
            </h2>
            <p className="mt-6 text-espresso/80 text-base md:text-lg leading-relaxed">
              V Karlíně otvíráme prostor pro každého, kdo má rád{" "}
              <strong>poctivé espresso bez třetí vlny experimentů</strong>. Pražená zrna od
              tradiční italské pražírny, klasická příprava, plný šálek crémy.
              Pokud máte rádi kyselou „specialty“ kávu, nejsme pro vás. Ale když
              hledáte to, co si dáte v Trastevere k snídani, jste doma.
            </p>
            <p className="mt-4 text-espresso/80 text-base md:text-lg leading-relaxed">
              Nejsme rodinný podnik s dětským koutkem — jsme{" "}
              <em className="font-italic-display">místo pro dospělé</em>:
              pracovní schůzky, klidné dopoledne s notebookem, večerní rande nebo
              Aperol s kamarády.
            </p>
          </Reveal>

          <div className="mt-10 grid sm:grid-cols-3 gap-5">
            {features.map((f, i) => (
              <Reveal key={f.title} delay={0.1 * i}>
                <div className="rounded-xl bg-bianco/60 p-5 ring-1 ring-border/60 h-full">
                  <f.icon className="size-5 text-terracotta" strokeWidth={1.6} />
                  <h3 className="mt-3 font-display text-lg">{f.title}</h3>
                  <p className="mt-1.5 text-sm text-espresso/70 leading-relaxed">
                    {f.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
