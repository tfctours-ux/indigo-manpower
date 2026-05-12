import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { getCountryFactCards } from "@/components/recruit/countryFacts";
import type { QuickFacts } from "@/components/recruit/types";

interface CountryMarketOverviewProps {
  countryName: string;
  marketOverview: string;
  quickFacts: QuickFacts;
}

export function CountryMarketOverview({ countryName, marketOverview, quickFacts }: CountryMarketOverviewProps) {
  const facts = getCountryFactCards(quickFacts).slice(0, 4);

  return (
    <section id="market-overview" className="bg-white py-20 dark:bg-[#0a0a0a] md:py-32">
      <div className="mx-auto grid max-w-7xl gap-16 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8">

        {/* Left: text */}
        <ScrollReveal>
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-primary/70" />
            <p className="font-accent text-[11px] uppercase tracking-[0.22em] text-primary">
              Market Overview
            </p>
          </div>
          <h2 className="mt-4 font-display text-[clamp(28px,4vw,48px)] font-bold leading-[1.06] text-charcoal dark:text-white">
            A compliant hiring channel{" "}
            <em className="not-italic text-charcoal/35 dark:text-white/30">
              for {countryName}.
            </em>
          </h2>
          <p className="mt-6 font-body text-[15px] leading-[1.85] text-warm-gray dark:text-white/50">
            {marketOverview}
          </p>
        </ScrollReveal>

        {/* Right: fact cards in 2×2 */}
        <div className="grid grid-cols-2 gap-3">
          {facts.map((fact, index) => {
            const Icon = fact.icon;
            return (
              <ScrollReveal key={fact.label} delay={index * 0.06}>
                <div className="group flex flex-col rounded-2xl border border-black/[0.06] bg-offwhite p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-black/[0.10] hover:shadow-[0_8px_32px_rgba(0,0,0,0.07)] dark:border-white/[0.06] dark:bg-[#141414] dark:hover:border-white/[0.10]">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/[0.08] text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-white dark:bg-primary/[0.12]">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <p className="mt-4 font-accent text-[10px] uppercase tracking-[0.18em] text-charcoal/35 dark:text-white/30">
                    {fact.label}
                  </p>
                  <p className="mt-1.5 font-body text-[15px] font-semibold leading-snug text-charcoal dark:text-white">
                    {fact.value}
                  </p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}