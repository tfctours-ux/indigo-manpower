import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { jobCategoryReferences } from "@/lib/jobs";

export function JobCategoriesReference() {
  return (
    <section id="job-categories" className="bg-white py-20 dark:bg-[#0a0a0a] md:py-32">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">

        <ScrollReveal>
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-primary/70" />
            <p className="font-accent text-[11px] uppercase tracking-[0.22em] text-primary">
              Job Categories
            </p>
          </div>
          <h2 className="mt-4 font-display text-[clamp(28px,4vw,48px)] font-bold leading-[1.06] text-charcoal dark:text-white">
            Full recruitment coverage{" "}
            <em className="not-italic text-charcoal/35 dark:text-white/30">
              for Pakistani professionals.
            </em>
          </h2>
          <p className="mt-4 max-w-xl font-body text-[15px] leading-[1.8] text-warm-gray dark:text-white/45">
            Browse the complete category reference used by our recruitment desk
            when matching candidates to verified Gulf employers.
          </p>
        </ScrollReveal>

        <div className="mt-12 divide-y divide-black/[0.06] border-y border-black/[0.06] dark:divide-white/[0.06] dark:border-white/[0.06]">
          {jobCategoryReferences.map((category, index) => (
            <ScrollReveal key={category.title} delay={index * 0.04}>
              <details
                open={index === 0}
                className="group"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 transition-colors duration-200">
                  <div className="flex items-center gap-4">
                    <span className="font-mono text-[10px] tracking-widest text-charcoal/20 dark:text-white/20">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="font-display text-[18px] font-bold text-charcoal dark:text-white">
                      {category.title}
                    </span>
                  </div>
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-black/[0.08] text-charcoal/40 transition-all duration-300 group-open:border-primary/30 group-open:bg-primary/[0.06] group-open:text-primary dark:border-white/[0.08] dark:text-white/30">
                    <span className="text-[16px] leading-none transition-transform duration-300 group-open:rotate-45">+</span>
                  </div>
                </summary>

                <div className="pb-6">
                  <div className="flex flex-wrap gap-2">
                    {category.roles.map((role) => (
                      <span
                        key={role}
                        className="rounded-full border border-black/[0.07] bg-black/[0.02] px-3.5 py-1.5 font-body text-[12px] font-medium text-charcoal/65 dark:border-white/[0.07] dark:bg-white/[0.04] dark:text-white/50"
                      >
                        {role}
                      </span>
                    ))}
                  </div>
                </div>
              </details>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}