import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { recruitmentStages } from "@/lib/constants";

export function CountryProcessSection() {
  return (
    <section id="country-process" className="bg-white py-20 dark:bg-[#0a0a0a] md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <ScrollReveal>
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-primary/70" />
                <p className="font-accent text-[11px] uppercase tracking-[0.22em] text-primary">
                  Recruitment Process
                </p>
              </div>
              <h2 className="mt-4 font-display text-[clamp(28px,4vw,48px)] font-bold leading-[1.06] text-charcoal dark:text-white">
                A compact 9-step route{" "}
                <em className="not-italic text-charcoal/35 dark:text-white/30">
                  from demand to departure.
                </em>
              </h2>
            </div>
            <div className="flex items-center gap-2 rounded-full border border-black/[0.07] bg-offwhite px-5 py-2.5 dark:border-white/[0.07] dark:bg-white/[0.04]">
              <span className="font-display text-[28px] font-bold leading-none text-primary">09</span>
              <span className="font-accent text-[10px] uppercase tracking-[0.16em] text-charcoal/35 dark:text-white/30">Stages</span>
            </div>
          </div>
        </ScrollReveal>

        {/* Steps */}
        <div className="mt-12 divide-y divide-black/[0.06] border-y border-black/[0.06] dark:divide-white/[0.06] dark:border-white/[0.06] md:grid md:grid-cols-3 md:divide-y-0 md:divide-x">
          {recruitmentStages.map((stage, index) => (
            <ScrollReveal key={stage.step} delay={index * 0.05}>
              <div className="group relative flex items-start gap-5 px-0 py-6 transition-colors duration-300 hover:bg-black/[0.012] dark:hover:bg-white/[0.02] md:flex-col md:gap-4 md:px-6 md:py-8">
                {/* Animated top border (desktop) */}
                <div className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-primary transition-transform duration-500 group-hover:scale-x-100 hidden md:block" />

                {/* Step number */}
                <span className="font-display text-[40px] font-bold leading-none text-primary md:text-[48px]">
                  {stage.step}
                </span>

                {/* Title */}
                <p className="pt-2 font-body text-[14px] font-semibold leading-snug text-charcoal dark:text-white md:pt-0 md:text-[15px]">
                  {stage.title}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}