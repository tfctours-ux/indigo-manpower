import { Eye, Target, TrendingUp } from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

const values = [
  {
    icon: Eye,
    number: "01",
    title: "Our Vision",
    body: "To be the most respected overseas recruitment agency connecting Pakistani talent with world-class employers — building careers and powering businesses across the Gulf and beyond.",
  },
  {
    icon: Target,
    number: "02",
    title: "Our Mission",
    body: "To shortlist, verify, and deploy exceptional Pakistani professionals with efficiency and integrity — fostering long-term partnerships that drive measurable growth for employers and meaningful opportunities for workers.",
  },
  {
    icon: TrendingUp,
    number: "03",
    title: "Our Goals",
    body: "To achieve 100% client satisfaction, expand our employer network across 10+ countries, and contribute meaningfully to Pakistan's economic development through ethical overseas employment.",
  },
];

export function ValuesSection() {
  return (
    <section id="values" className="relative overflow-hidden bg-[#080808] py-20 text-white md:py-32">
      {/* Grid texture */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.022)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.022)_1px,transparent_1px)] bg-[size:48px_48px]" />

      {/* Top accent */}
      <div
        className="absolute inset-x-0 top-0 h-[2px]"
        style={{ background: "linear-gradient(90deg, transparent, #C8102E 30%, #e8c97e 50%, #C8102E 70%, transparent)" }}
        aria-hidden="true"
      />

      {/* Ambient glow */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-[400px] w-[800px] -translate-x-1/2 rounded-full bg-primary/[0.07] blur-[80px]" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <ScrollReveal>
          <div className="mb-14 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-primary/60" />
                <p className="font-accent text-[11px] uppercase tracking-[0.22em] text-primary">
                  Our Foundation
                </p>
              </div>
              <h2 className="mt-4 font-display text-[clamp(30px,4vw,50px)] font-bold leading-[1.06] text-white">
                Vision, Mission &{" "}
                <em className="not-italic text-white/35">Goals</em>
              </h2>
            </div>
          </div>
        </ScrollReveal>

        {/* Cards */}
        <div className="grid gap-5 md:grid-cols-3">
          {values.map((item, index) => (
            <ScrollReveal key={item.title} delay={index * 0.1}>
              <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.03] p-7 transition-all duration-500 hover:border-white/[0.14] hover:bg-white/[0.06]">
                {/* Top line accent */}
                <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-primary/60 via-primary/30 to-transparent" />

                {/* Number + icon row */}
                <div className="flex items-start justify-between">
                  <span className="font-mono text-[11px] tracking-widest text-white/15">
                    {item.number}
                  </span>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/[0.12] text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-white">
                    <item.icon className="h-4.5 w-4.5" aria-hidden="true" />
                  </div>
                </div>

                {/* Divider */}
                <div className="my-5 h-px bg-white/[0.06]" />

                {/* Text */}
                <h3 className="font-display text-[22px] font-bold leading-tight text-white">
                  {item.title}
                </h3>
                <p className="mt-3 flex-1 font-body text-[14px] leading-[1.8] text-white/45">
                  {item.body}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}