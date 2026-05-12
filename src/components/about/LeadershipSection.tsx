import { Phone, Quote } from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { companyInfo } from "@/lib/constants";

export function LeadershipSection() {
  return (
    <section id="leadership" className="bg-offwhite py-20 dark:bg-[#0e0e0e] md:py-32">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">

        {/* Section label */}
        <ScrollReveal>
          <div className="mb-10 flex items-center gap-3">
            <span className="h-px w-8 bg-primary/70" />
            <p className="font-accent text-[11px] uppercase tracking-[0.22em] text-primary">
              Leadership
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div className="relative overflow-hidden rounded-3xl border border-black/[0.06] bg-white shadow-[0_8px_48px_rgba(0,0,0,0.08)] dark:border-white/[0.06] dark:bg-[#141414]">

            {/* Red left bar */}
            <div className="absolute inset-y-0 left-0 w-[3px] bg-gradient-to-b from-transparent via-primary to-transparent" aria-hidden="true" />

            {/* Subtle grid */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.012)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.012)_1px,transparent_1px)] bg-[size:36px_36px] dark:bg-[linear-gradient(rgba(255,255,255,0.018)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.018)_1px,transparent_1px)]" />

            <div className="relative flex flex-col gap-8 p-8 md:flex-row md:items-center md:gap-12 md:p-12">

              {/* Avatar */}
              <div className="flex flex-col items-center gap-3 md:items-start">
                <div className="relative flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl bg-primary/[0.08] dark:bg-primary/[0.12]">
                  <span className="font-display text-4xl font-bold text-primary">RK</span>
                  {/* Corner accent */}
                  <div className="absolute -bottom-1 -right-1 h-5 w-5 rounded-md bg-primary" aria-hidden="true" />
                </div>
                {/* Direct phone CTA */}
                <a
                  href={`tel:${companyInfo.ceoPhone}`}
                  className="group mt-2 inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/[0.06] px-4 py-2 font-body text-[12px] font-semibold text-primary transition-all duration-300 hover:bg-primary hover:text-white hover:border-primary"
                >
                  <Phone className="h-3 w-3" />
                  {companyInfo.ceoPhone}
                </a>
              </div>

              {/* Content */}
              <div className="flex-1">
                <p className="font-display text-[clamp(22px,3vw,34px)] font-bold leading-tight text-charcoal dark:text-white">
                  Rana Khalid Parvez Khan
                </p>
                <p className="mt-1.5 font-accent text-[11px] uppercase tracking-[0.18em] text-charcoal/40 dark:text-white/35">
                  Chief Executive Officer
                </p>

                <div className="my-6 h-px bg-black/[0.06] dark:bg-white/[0.06]" />

                {/* Quote */}
                <div className="relative">
                  <Quote className="absolute -left-1 -top-1 h-6 w-6 text-primary/20" aria-hidden="true" />
                  <p className="pl-6 font-body text-[15px] leading-[1.8] text-warm-gray dark:text-white/55">
                    With deep expertise in overseas recruitment and a commitment to
                    ethical employment practices, Rana Khalid leads IndiGo Manpower
                    Promoters with a vision to elevate Pakistan's talent on the
                    global stage — building careers and powering Gulf businesses
                    with integrity at every step.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}