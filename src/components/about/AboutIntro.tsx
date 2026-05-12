import { BadgeCheck, Globe, ShieldCheck, Star, Users } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { companyInfo } from "@/lib/constants";

const credentials = ["POEPA Member", "Est. 2009", "5 Gulf Countries"];

const stats = [
  { icon: Users, value: "1,000+", label: "Workers Placed" },
  { icon: Globe, value: "05", label: "Gulf Countries" },
  { icon: Star, value: "15+", label: "Years Experience" },
];

export function AboutIntro() {
  return (
    <section id="about-intro" className="bg-offwhite py-20 dark:bg-[#0e0e0e] md:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">

        {/* ── Left: Text ── */}
        <ScrollReveal>
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-primary/70" />
            <p className="font-accent text-[11px] uppercase tracking-[0.22em] text-primary">
              Introduction
            </p>
          </div>

          <h2 className="mt-5 font-display text-[clamp(32px,4.5vw,52px)] font-bold leading-[1.06] tracking-tight text-charcoal dark:text-white">
            About IndiGo{" "}
            <em className="not-italic text-charcoal/35 dark:text-white/30">
              Manpower Promoters
            </em>
          </h2>

          <div className="mt-7 space-y-4 font-body text-[15px] leading-[1.8] text-warm-gray dark:text-white/55">
            <p className="border-l-2 border-primary/50 pl-4 text-charcoal/75 dark:text-white/70">
              IndiGo Manpower Promoters is a government-registered overseas
              employment agency, licensed under OP &amp; HRD / 5176 / SKT, and a
              proud member of the Pakistan Overseas Employment Promoters
              Association (POEPA). Based in Gujranwala, we have spent over a
              decade building a trusted bridge between Pakistan's skilled
              workforce and employers across the Gulf region.
            </p>
            <p>
              Our fully automated office infrastructure, connected to partner
              offices in Saudi Arabia, Qatar, UAE, Oman, and Bahrain, allows us
              to process recruitment demands at scale without compromising on
              quality or compliance.
            </p>
            <p>
              From FMCG and Engineering to Healthcare, Construction, IT, and
              Finance — whether you need one specialist or five hundred workers,
              our recruitment professionals execute your mandate with speed and
              precision.
            </p>
          </div>

          {/* Credential badges */}
          <div className="mt-8 flex flex-wrap gap-2.5">
            {credentials.map((credential) => (
              <span
                key={credential}
                className="flex items-center gap-1.5 rounded-full border border-black/[0.07] bg-white px-4 py-2 font-body text-[12px] font-semibold text-charcoal shadow-sm dark:border-white/[0.08] dark:bg-white/[0.05] dark:text-white/70"
              >
                <BadgeCheck className="h-3 w-3 text-primary" aria-hidden="true" />
                {credential}
              </span>
            ))}
          </div>

          <Button href="/services" className="mt-8">
            View Our Services
          </Button>
        </ScrollReveal>

        {/* ── Right: Dark card ── */}
        <ScrollReveal direction="right">
          <div className="relative overflow-hidden rounded-3xl bg-[#0e0e0e] p-8 shadow-[0_24px_80px_rgba(0,0,0,0.22)] dark:bg-[#161616] md:p-10">
            {/* Grid texture */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:40px_40px]" />
            {/* Red glow */}
            <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-primary/25 blur-3xl" aria-hidden="true" />

            <div className="relative">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-primary" />
                <p className="font-accent text-[10px] uppercase tracking-[0.2em] text-primary">
                  Registered Agency
                </p>
              </div>

              <h3 className="mt-5 font-display text-[clamp(28px,3.5vw,42px)] font-bold leading-[1.08] text-white">
                15+ Years Connecting Pakistan to the Gulf
              </h3>

              {/* Divider */}
              <div className="my-8 h-px bg-gradient-to-r from-primary/40 via-white/10 to-transparent" />

              {/* Stats */}
              <div className="grid gap-3">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="group flex items-center gap-4 rounded-2xl border border-white/[0.07] bg-white/[0.04] px-5 py-4 transition-colors duration-300 hover:border-white/[0.12] hover:bg-white/[0.07]"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
                      <stat.icon className="h-4.5 w-4.5" aria-hidden="true" />
                    </div>
                    <div className="flex flex-1 items-center justify-between">
                      <p className="font-body text-[13px] text-white/50">{stat.label}</p>
                      <p className="font-display text-[28px] font-bold leading-none text-white tabular-nums">
                        {stat.value}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* License */}
              <div className="mt-7 inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.04] px-4 py-2">
                <ShieldCheck className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                <span className="font-body text-[11px] font-medium text-white/45">
                  License: {companyInfo.license}
                </span>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}