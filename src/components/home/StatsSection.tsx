"use client";

import { useInView } from "framer-motion";
import { useRef } from "react";
import { Users, CalendarDays, Globe2, Briefcase, type LucideIcon } from "lucide-react";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { cn } from "@/lib/utils";

const stats: Array<{
  value: number;
  suffix: string;
  label: string;
  sub: string;
  icon: LucideIcon;
}> = [
  {
    value: 1000,
    suffix: "+",
    label: "Workers Placed",
    sub: "Across Gulf markets",
    icon: Users,
  },
  {
    value: 15,
    suffix: "+",
    label: "Years Active",
    sub: "Licensed since 2009",
    icon: CalendarDays,
  },
  {
    value: 5,
    suffix: "",
    label: "Gulf Countries",
    sub: "KSA · UAE · QAT · OMN · BHR",
    icon: Globe2,
  },
  {
    value: 50,
    suffix: "+",
    label: "Industries Served",
    sub: "From construction to care",
    icon: Briefcase,
  },
];

function StatCard({
  stat,
  index,
}: {
  stat: (typeof stats)[number];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <div
      ref={ref}
      className={cn(
        "group relative flex flex-col items-start justify-between overflow-hidden p-8 transition-all duration-500",
        // Borders between cells
        index < stats.length - 1 && "lg:border-r lg:border-[--color-border]",
        index < 2 && "border-b border-[--color-border] lg:border-b-0",
      )}
      style={{
        transitionDelay: `${index * 80}ms`,
        opacity: isInView ? 1 : 0,
        transform: isInView ? "translateY(0)" : "translateY(20px)",
      }}
    >
      {/* Background fill on hover */}
      <div className="absolute inset-0 -z-10 translate-y-full bg-primary/[0.03] transition-transform duration-500 group-hover:translate-y-0" />

      {/* Top row: icon + accent line */}
      <div className="flex w-full items-center justify-between">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <stat.icon className="h-[18px] w-[18px]" aria-hidden="true" />
        </div>
        {/* Decorative index number */}
        <span className="font-accent text-[13px] uppercase tracking-[0.12em] text-black/20 dark:text-white/15">
          0{index + 1}
        </span>
      </div>

      {/* Number */}
      <div className="mt-6">
        <p className="font-dm-sans text-[clamp(46px,4.6vw,64px)] font-bold leading-none tracking-[-0.045em] text-primary tabular-nums">
          <AnimatedCounter value={stat.value} suffix={stat.suffix} />
        </p>
      </div>

      {/* Labels */}
      <div className="mt-4 border-t border-[--color-border] pt-4 w-full">
        <p className="font-dm-sans text-[15px] font-semibold text-charcoal dark:text-white">
          {stat.label}
        </p>
        <p className="mt-1 font-dm-sans text-[13px] leading-relaxed text-warm-gray dark:text-white/70">
          {stat.sub}
        </p>
      </div>

      {/* Bottom accent line that grows on hover */}
      <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-primary to-transparent transition-all duration-500 group-hover:w-full" />
    </div>
  );
}

export function StatsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  return (
    <section
      ref={sectionRef}
      id="stats"
      className="relative bg-white py-24 dark:bg-[#161616]"
    >
      {/* Subtle dot-grid texture */}
      <div className="absolute inset-0 dot-grid opacity-40 dark:opacity-20" />

      {/* Crimson glow top-center */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 mx-auto h-px max-w-2xl"
        style={{
          boxShadow: "0 0 80px 40px rgba(200,16,46,0.06)",
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div
          className="mb-14 flex flex-col items-center text-center"
          style={{
            opacity: isInView ? 1 : 0,
            transform: isInView ? "translateY(0)" : "translateY(16px)",
            transition: "opacity 0.6s ease, transform 0.6s ease",
          }}
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="h-px w-8 bg-primary/50" />
            <span className="font-accent text-[15px] uppercase tracking-[0.16em] text-primary">
              By the Numbers
            </span>
            <span className="h-px w-8 bg-primary/50" />
          </div>
          <h2 className="font-display text-4xl font-semibold tracking-[-0.005em] text-charcoal dark:text-white md:text-5xl">
            Proven Track Record
          </h2>
          <p className="mt-3 max-w-lg font-dm-sans text-[16px] leading-[1.75] text-warm-gray dark:text-white/75">
            Over a decade of trusted placements across the Gulf, backed by government licensing and POEPA certification.
          </p>
        </div>

        {/* Stats grid card */}
        <div
          className="overflow-hidden rounded-3xl border border-[--color-border] bg-white shadow-[0_8px_40px_rgba(0,0,0,0.07)] dark:bg-[#1C1C1C] dark:shadow-[0_8px_40px_rgba(0,0,0,0.4)]"
          style={{
            opacity: isInView ? 1 : 0,
            transform: isInView ? "translateY(0)" : "translateY(24px)",
            transition: "opacity 0.7s ease 0.15s, transform 0.7s ease 0.15s",
          }}
        >
          {/* Gold top-line */}
          <div
            className="h-[2px] w-full"
            style={{
              background:
                "linear-gradient(90deg, transparent, #C8102E 25%, #e8c97e 50%, #C8102E 75%, transparent)",
            }}
            aria-hidden="true"
          />

          <div className="grid grid-cols-2 lg:grid-cols-4">
            {stats.map((stat, i) => (
              <StatCard key={stat.label} stat={stat} index={i} />
            ))}
          </div>

          {/* Bottom strip */}
          <div className="flex items-center justify-between border-t border-[--color-border] px-8 py-4">
            <p className="font-accent text-[13px] uppercase tracking-[0.12em] text-warm-gray dark:text-white/55">
              License No. OP &amp; HRD / 5176 / SKT
            </p>
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 font-dm-sans text-[11px] font-semibold text-emerald-700 dark:border-emerald-800/40 dark:bg-emerald-900/20 dark:text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Actively Recruiting
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
