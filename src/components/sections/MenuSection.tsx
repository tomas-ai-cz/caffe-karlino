"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Reveal } from "@/components/Reveal";
import { ALLERGENS, MENU, type AllergenKey } from "@/data/menu";

const formatPrice = (n: number) =>
  n === 0
    ? "v ceně"
    : new Intl.NumberFormat("cs-CZ", {
        style: "currency",
        currency: "CZK",
        maximumFractionDigits: 0,
      }).format(n);

const badgeStyles: Record<string, string> = {
  novinka: "bg-terracotta/10 text-terracotta border-terracotta/30",
  doporučujeme: "bg-gold/15 text-espresso border-gold/40",
  veganské: "bg-oliva/15 text-oliva border-oliva/40",
};

function AllergenChips({ allergens }: { allergens: AllergenKey[] }) {
  if (allergens.length === 0) {
    return (
      <span className="text-[10px] uppercase tracking-wider text-oliva font-medium">
        Bez alergenů
      </span>
    );
  }
  return (
    <div className="flex flex-wrap gap-1">
      {allergens.map((a) => (
        <span
          key={a}
          title={ALLERGENS[a].label}
          className="inline-flex items-center justify-center min-w-6 h-6 px-1.5 rounded-full bg-espresso/5 text-espresso/70 text-[11px] font-medium tabular-nums"
        >
          {ALLERGENS[a].code}
        </span>
      ))}
    </div>
  );
}

export function MenuSection() {
  return (
    <section id="menu" className="section bg-bianco">
      <div className="container-tight">
        <Reveal className="text-center max-w-2xl mx-auto">
          <p className="font-italic-display text-terracotta text-lg">il menu</p>
          <h2 className="font-display text-4xl md:text-5xl mt-2 leading-tight">
            Menu
          </h2>
          <p className="mt-4 text-espresso/70">
            Klasická italská káva, brunch po celý den a sklenka vína k tomu.
            Ceny v Kč včetně DPH.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <Tabs defaultValue={MENU[0].id} className="mt-12">
            <TabsList className="bg-transparent flex flex-wrap justify-center gap-2 h-auto mb-10">
              {MENU.map((cat) => (
                <TabsTrigger
                  key={cat.id}
                  value={cat.id}
                  className="rounded-full px-5 py-2 data-[state=active]:bg-espresso data-[state=active]:text-crema border border-border/60 bg-transparent text-espresso/70 hover:text-espresso transition-colors"
                >
                  {cat.title}
                </TabsTrigger>
              ))}
            </TabsList>

            {MENU.map((cat) => (
              <TabsContent key={cat.id} value={cat.id} className="mt-0">
                <div className="text-center mb-8">
                  <p className="font-italic-display text-terracotta text-base">
                    {cat.italian}
                  </p>
                  <p className="text-sm text-espresso/60 mt-1">{cat.subtitle}</p>
                </div>
                <ul className="grid gap-4 md:grid-cols-2 max-w-4xl mx-auto">
                  {cat.items.map((item) => (
                    <li
                      key={item.id}
                      className="rounded-xl bg-crema/40 p-5 ring-1 ring-border/50 hover:ring-terracotta/40 transition-all"
                    >
                      <div className="flex items-baseline justify-between gap-4">
                        <div className="min-w-0">
                          <h3 className="font-display text-lg leading-snug text-espresso">
                            {item.name}
                            {item.badge && (
                              <span
                                className={`ml-2 inline-block text-[10px] uppercase tracking-wider font-medium px-2 py-0.5 rounded-full border ${badgeStyles[item.badge]}`}
                              >
                                {item.badge}
                              </span>
                            )}
                          </h3>
                          {item.nameIt && item.nameIt !== item.name && (
                            <p className="font-italic-display text-sm text-espresso/50 -mt-0.5">
                              {item.nameIt}
                            </p>
                          )}
                        </div>
                        <span className="font-display text-base text-terracotta tabular-nums shrink-0">
                          {formatPrice(item.price)}
                        </span>
                      </div>
                      {item.description && (
                        <p className="mt-2 text-sm text-espresso/70 leading-relaxed">
                          {item.description}
                        </p>
                      )}
                      <div className="mt-3 pt-3 border-t border-border/40">
                        <AllergenChips allergens={item.allergens} />
                      </div>
                    </li>
                  ))}
                </ul>
              </TabsContent>
            ))}
          </Tabs>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="mt-12 max-w-3xl mx-auto rounded-xl bg-espresso/5 p-5 text-xs text-espresso/70 leading-relaxed">
            <strong className="font-medium">Alergeny dle EU:</strong>{" "}
            {Object.values(ALLERGENS)
              .map((a) => `${a.code} — ${a.label}`)
              .join(" · ")}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
