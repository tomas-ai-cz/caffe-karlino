import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { MapEmbedClient } from "@/components/sections/MapEmbedClient";
import { site } from "@/data/site";

export function Contact() {
  return (
    <section id="kontakt" className="section bg-bianco">
      <div className="container-tight">
        <Reveal className="text-center max-w-2xl mx-auto">
          <p className="font-italic-display text-terracotta text-lg">vieni a trovarci</p>
          <h2 className="font-display text-4xl md:text-5xl mt-2 leading-tight">
            Najdete nás v Karlíně
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-5 md:gap-8">
          <Reveal className="md:col-span-2 space-y-5">
            <div className="rounded-2xl bg-crema/40 p-6 ring-1 ring-border/50">
              <div className="flex gap-4">
                <MapPin className="size-5 text-terracotta shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-display text-lg">Adresa</h3>
                  <p className="text-sm text-espresso/70 mt-1">
                    {site.address.street}
                    <br />
                    {site.address.zip} {site.address.city}
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-crema/40 p-6 ring-1 ring-border/50">
              <div className="flex gap-4">
                <Phone className="size-5 text-terracotta shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-display text-lg">Rezervace</h3>
                  <p className="text-sm text-espresso/70 mt-1">
                    Nejjednodušší je{" "}
                    <a href="#rezervace" className="underline decoration-terracotta/40 hover:decoration-terracotta">
                      formulář na webu
                    </a>
                    , ale taky můžete:
                  </p>
                  <ul className="mt-3 space-y-1.5 text-sm">
                    <li>
                      <a
                        href={site.phoneHref}
                        className="text-espresso hover:text-terracotta font-medium"
                      >
                        {site.phone}
                      </a>
                    </li>
                    <li>
                      <a
                        href={`mailto:${site.email}?subject=Rezervace%20stolu`}
                        className="text-espresso hover:text-terracotta font-medium inline-flex items-center gap-2"
                      >
                        <Mail className="size-3.5" />
                        {site.email}
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-crema/40 p-6 ring-1 ring-border/50">
              <div className="flex gap-4">
                <Clock className="size-5 text-terracotta shrink-0 mt-0.5" />
                <div className="flex-1">
                  <h3 className="font-display text-lg">Otevírací doba</h3>
                  <ul className="mt-2 space-y-1 text-sm">
                    {site.hours.map((h) => (
                      <li key={h.day} className="flex justify-between">
                        <span className="text-espresso/80">{h.day}</span>
                        <span className="text-espresso/60 tabular-nums">
                          {h.range}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="md:col-span-3">
            <div className="rounded-2xl overflow-hidden ring-1 ring-border/50 aspect-[4/3] md:aspect-auto md:h-full min-h-[420px]">
              <MapEmbedClient />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
