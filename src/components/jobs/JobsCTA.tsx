import { ArrowRight, MessageCircle } from "lucide-react";
import Link from "next/link";
import { companyInfo } from "@/lib/constants";

export function JobsCTA() {
  return (
    <section id="jobs-cta" className="relative overflow-hidden bg-primary py-20 text-white md:py-28">
      {/* Grid texture */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:48px_48px]" />
      {/* Glow spots */}
      <div className="pointer-events-none absolute -left-24 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-white/[0.08] blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-24 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-black/[0.15] blur-3xl" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">

          <div className="max-w-xl">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-white/40" />
              <p className="font-accent text-[11px] uppercase tracking-[0.22em] text-white/70">
                Candidate Support
              </p>
            </div>
            <h2 className="mt-4 font-display text-[clamp(28px,4.5vw,52px)] font-bold leading-[1.06] text-white">
              Don't see your role?{" "}
              <em className="not-italic text-white/60">We can still help.</em>
            </h2>
            <p className="mt-4 font-body text-[15px] leading-[1.75] text-white/65">
              We fill hundreds of positions monthly. Contact us with your skills
              and preferred country — we'll match you with the right employer.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
            <Link
              href="/contact"
              className="group inline-flex h-[52px] items-center justify-center gap-2.5 rounded-full bg-white px-7 font-body text-[14px] font-semibold text-primary transition-all duration-300 hover:bg-white/90 hover:shadow-[0_8px_24px_rgba(0,0,0,0.2)]"
            >
              Send Your CV
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <a
              href={companyInfo.whatsappUrl}
              className="inline-flex h-[52px] items-center justify-center gap-2.5 rounded-full border border-white/30 bg-white/10 px-7 font-body text-[14px] font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:border-white/50 hover:bg-white/20"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}