import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { getCountryFactCards } from "@/components/recruit/countryFacts";
import type { QuickFacts } from "@/components/recruit/types";

interface CountryQuickFactsProps {
  quickFacts: QuickFacts;
}

export function CountryQuickFacts({ quickFacts }: CountryQuickFactsProps) {
  const facts = getCountryFactCards(quickFacts);

  return (
    <section id="quick-facts" className="bg-offwhite py-16 dark:bg-[#0e0e0e]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex items-center gap-3 mb-8">
            <span className="h-px w-8 bg-primary/70" />
            <p className="font-accent text-[11px] uppercase tracking-[0.22em] text-primary">
              Quick Facts
            </p>
          </div>
        </ScrollReveal>

        <div className="grid divide-y divide-black/[0.06] border border-black/[0.06] rounded-2xl overflow-hidden dark:divide-white/[0.06] dark:border-white/[0.06] sm:grid-cols-2 sm:divide-y-0 sm:divide-x lg:grid-cols-5">
          {facts.map((fact, index) => {
            const Icon = fact.icon;
            return (
              <ScrollReveal key={fact.label} delay={index * 0.05}>
                <div className="group flex flex-col bg-white px-6 py-6 transition-colors duration-300 hover:bg-primary/[0.02] dark:bg-[#141414] dark:hover:bg-white/[0.02]">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/[0.07] text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-white dark:bg-primary/[0.12]">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <p className="mt-4 font-accent text-[10px] uppercase tracking-[0.18em] text-charcoal/35 dark:text-white/30">
                    {fact.label}
                  </p>
                  <p className="mt-1.5 font-body text-[14px] font-semibold leading-snug text-charcoal dark:text-white">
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