import { AnimatedCounter } from "@/components/ui/AnimatedCounter";

const stats = [
  { value: 15, suffix: "+", label: "Years of Experience", description: "Established 2009" },
  { value: 1000, suffix: "+", label: "Placements Made", description: "Across all Gulf states" },
  { value: 5, suffix: "", label: "Gulf Countries", description: "KSA · UAE · QAT · OMN · BHR" },
  { value: 50, suffix: "+", label: "Industries Served", description: "Engineering to hospitality" },
];

export function AboutStatsSection() {
  return (
    <section id="about-stats" className="bg-white py-0 dark:bg-[#0a0a0a]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Full-width stat bar */}
        <div className="grid divide-y divide-black/[0.06] border-y border-black/[0.06] dark:divide-white/[0.06] dark:border-white/[0.06] sm:grid-cols-2 sm:divide-y-0 sm:divide-x lg:grid-cols-4">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className="group relative flex flex-col items-start px-8 py-10 transition-colors duration-300 hover:bg-black/[0.015] dark:hover:bg-white/[0.02] sm:px-10 lg:px-12"
            >
              {/* Subtle top accent on hover */}
              <div className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-primary transition-transform duration-500 group-hover:scale-x-100" />

              <span className="font-accent text-[10px] uppercase tracking-[0.18em] text-charcoal/30 dark:text-white/25">
                {stat.description}
              </span>

              <p className="mt-2 font-display text-[clamp(48px,5vw,72px)] font-bold leading-none tracking-tight text-primary tabular-nums">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </p>

              <p className="mt-3 font-body text-[13px] font-semibold uppercase tracking-[0.14em] text-charcoal/50 dark:text-white/40">
                {stat.label}
              </p>

              {/* Index number */}
              <span className="absolute bottom-6 right-8 font-mono text-[11px] text-charcoal/10 dark:text-white/10">
                {String(i + 1).padStart(2, "0")}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}