import { ScrollReveal } from "@/components/ui/ScrollReveal";

interface CountryIndustriesProps {
  topIndustries: string[];
}

export function CountryIndustries({ topIndustries }: CountryIndustriesProps) {
  return (
    <section id="country-industries" className="relative overflow-hidden bg-[#080808] py-16 text-white md:py-20">
      {/* Grid texture */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.022)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.022)_1px,transparent_1px)] bg-[size:48px_48px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-primary/60" />
              <p className="font-accent text-[11px] uppercase tracking-[0.22em] text-primary">
                Top Industries
              </p>
            </div>
            <div className="flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.04] px-4 py-1.5">
              <span className="font-display text-[20px] font-bold leading-none text-primary">
                {topIndustries.length}
              </span>
              <span className="font-accent text-[10px] uppercase tracking-[0.14em] text-white/30">Sectors</span>
            </div>
          </div>
        </ScrollReveal>

        <div className="mt-8 grid divide-y divide-white/[0.05] border-y border-white/[0.05] sm:grid-cols-2 sm:divide-y-0 sm:divide-x lg:grid-cols-3">
          {topIndustries.map((industry, index) => (
            <ScrollReveal key={industry} delay={index * 0.04}>
              <div className="group flex items-center justify-between px-5 py-4 transition-colors duration-300 hover:bg-white/[0.03]">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[10px] tracking-widest text-white/15">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="font-body text-[14px] font-medium text-white/55 transition-colors duration-300 group-hover:text-white">
                    {industry}
                  </span>
                </div>
                <div className="h-1.5 w-1.5 rounded-full bg-primary/40 transition-colors duration-300 group-hover:bg-primary" />
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}