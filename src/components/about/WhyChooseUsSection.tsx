import {
  BadgeCheck,
  Clock,
  Globe,
  Headphones,
  ShieldCheck,
  Users,
} from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

const differentiators = [
  {
    icon: BadgeCheck,
    number: "01",
    title: "POEPA Certified",
    body: "Government-registered and fully compliant with Pakistan's overseas employment laws.",
  },
  {
    icon: Clock,
    number: "02",
    title: "72-Hour Turnaround",
    body: "Pre-screened shortlists delivered within 72 hours of demand letter receipt.",
  },
  {
    icon: Globe,
    number: "03",
    title: "Gulf Expertise",
    body: "Dedicated country desks for Saudi Arabia, Qatar, UAE, Oman, and Bahrain.",
  },
  {
    icon: Users,
    number: "04",
    title: "Massive Talent Pool",
    body: "Access to a live database of 10,000+ pre-verified candidates across all industries.",
  },
  {
    icon: ShieldCheck,
    number: "05",
    title: "Zero Illegal Practices",
    body: "We operate exclusively through legal channels. No under-table dealings, ever.",
  },
  {
    icon: Headphones,
    number: "06",
    title: "End-to-End Support",
    body: "From first call to post-deployment follow-up, we are with you at every step.",
  },
];

export function WhyChooseUsSection() {
  return (
    <section id="why-choose-us" className="bg-offwhite py-20 dark:bg-[#0a0a0a] md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <ScrollReveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-primary/70" />
                <p className="font-accent text-[11px] uppercase tracking-[0.22em] text-primary">
                  Why Choose Us
                </p>
              </div>
              <h2 className="mt-4 font-display text-[clamp(30px,4.5vw,52px)] font-bold leading-[1.06] text-charcoal dark:text-white">
                Built for employers who demand{" "}
                <em className="not-italic text-charcoal/35 dark:text-white/30">
                  trust, speed &amp; compliance.
                </em>
              </h2>
            </div>
          </div>
        </ScrollReveal>

        {/* Grid */}
        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {differentiators.map((item, index) => (
            <ScrollReveal key={item.title} delay={index * 0.07}>
              <div className="group relative flex flex-col rounded-2xl border border-black/[0.06] bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(0,0,0,0.08)] dark:border-white/[0.06] dark:bg-[#141414] dark:hover:shadow-[0_12px_40px_rgba(0,0,0,0.4)]">

                {/* Animated top border */}
                <div className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 rounded-t-2xl bg-primary transition-transform duration-500 group-hover:scale-x-100" />

                {/* Icon + number row */}
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/[0.07] text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-white dark:bg-primary/[0.12]">
                    <item.icon className="h-4.5 w-4.5" aria-hidden="true" />
                  </div>
                  <span className="font-mono text-[11px] tracking-widest text-charcoal/15 dark:text-white/12">
                    {item.number}
                  </span>
                </div>

                {/* Text */}
                <h3 className="mt-5 font-display text-[19px] font-bold leading-snug text-charcoal dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-2.5 flex-1 font-body text-[14px] leading-[1.75] text-warm-gray dark:text-white/45">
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