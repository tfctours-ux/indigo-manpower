import { BadgeCheck, FileCheck2, Handshake, UserCheck } from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

interface CountryTrustSectionProps {
  whyHireFromPakistan: string;
}

const trustPoints = [
  {
    icon: BadgeCheck,
    title: "Government-licensed agency",
    detail: "OP & HRD / 5176 / SKT",
  },
  {
    icon: Handshake,
    title: "Direct employer relationships",
    detail: "No middlemen, no markups",
  },
  {
    icon: UserCheck,
    title: "Pre-screened, medically fit candidates",
    detail: "Only verified talent presented",
  },
  {
    icon: FileCheck2,
    title: "Embassy-attested documentation",
    detail: "Zero legal risk for employers",
  },
];

export function CountryTrustSection({ whyHireFromPakistan }: CountryTrustSectionProps) {
  return (
    <section id="country-trust" className="relative overflow-hidden bg-[#0e0e0e] py-20 text-white md:py-32">
      {/* Grid texture */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.022)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.022)_1px,transparent_1px)] bg-[size:48px_48px]" />
      {/* Glow */}
      <div className="pointer-events-none absolute -left-32 top-1/2 h-[500px] w-[500px] -translate-y-1/2 rounded-full bg-primary/[0.07] blur-[80px]" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-7xl gap-16 px-4 sm:px-6 lg:grid-cols-2 lg:items-start lg:px-8">

        {/* Left */}
        <ScrollReveal>
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-primary/60" />
            <p className="font-accent text-[11px] uppercase tracking-[0.22em] text-primary">
              Why Hire Through IndiGo
            </p>
          </div>
          <h2 className="mt-4 font-display text-[clamp(28px,4vw,48px)] font-bold leading-[1.06] text-white">
            Pakistan's talent,{" "}
            <em className="not-italic text-white/30">deployed with discipline.</em>
          </h2>
          <p className="mt-6 font-body text-[15px] leading-[1.85] text-white/45">
            {whyHireFromPakistan}
          </p>
        </ScrollReveal>

        {/* Right: trust points */}
        <div className="divide-y divide-white/[0.06]">
          {trustPoints.map((point, index) => {
            const Icon = point.icon;
            return (
              <ScrollReveal key={point.title} delay={index * 0.07}>
                <div className="group flex items-start gap-5 py-6 first:pt-0 last:pb-0">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/[0.10] text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-white">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-body text-[15px] font-semibold text-white">
                      {point.title}
                    </p>
                    <p className="mt-0.5 font-body text-[13px] text-white/35">
                      {point.detail}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}