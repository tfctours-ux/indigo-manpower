import { ArrowRight, Phone } from "lucide-react";
import Link from "next/link";
import { companyInfo } from "@/lib/constants";

export function CountryContactCTA() {
  return (
    <section id="country-contact" className="relative overflow-hidden bg-primary py-20 text-white md:py-28">
      {/* Grid texture */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:48px_48px]" />
      {/* Glow spots */}
      <div className="pointer-events-none absolute -left-24 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-white/[0.08] blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-24 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-black/[0.15] blur-3xl" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">

          {/* Left */}
          <div className="max-w-xl">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-white/40" />
              <p className="font-accent text-[11px] uppercase tracking-[0.22em] text-white/70">
                Employer Desk
              </p>
            </div>
            <h2 className="mt-4 font-display text-[clamp(30px,5vw,56px)] font-bold leading-[1.04] text-white">
              Start Hiring from Pakistan.
            </h2>
            <p className="mt-4 font-body text-[15px] leading-[1.75] text-white/65">
              Submit your demand letter and our team will respond within 24 hours with a tailored recruitment plan.
            </p>
          </div>

          {/* Right: action buttons */}
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
            <Link
              href="/contact"
              className="group inline-flex h-[52px] items-center justify-center gap-2.5 rounded-full bg-white px-7 font-body text-[14px] font-semibold text-primary transition-all duration-300 hover:bg-white/90 hover:shadow-[0_8px_24px_rgba(0,0,0,0.2)]"
            >
              Submit Hiring Request
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <a
              href={`tel:${companyInfo.phone1}`}
              className="group inline-flex h-[52px] items-center justify-center gap-2.5 rounded-full border border-white/30 bg-white/10 px-7 font-body text-[14px] font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:border-white/50 hover:bg-white/20"
            >
              <Phone className="h-4 w-4" />
              Call Us Now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}