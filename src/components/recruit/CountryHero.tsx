import type { ReactNode } from "react";
import Image from "next/image";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import type { CountryHeroImage } from "@/types";

interface CountryHeroProps {
  countryName: string;
  flagSvg?: ReactNode;
  heroImage?: CountryHeroImage;
  heroTagline: string;
}

export function CountryHero({ countryName, flagSvg, heroImage, heroTagline }: CountryHeroProps) {
  return (
    <section id="country-hero" className="relative isolate min-h-[70vh] overflow-hidden bg-[#080808] text-white">
      {/* Background image */}
      {heroImage && (
        <div className="absolute inset-0 -z-20">
          <Image
            src={heroImage.src}
            alt={heroImage.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
      )}

      {/* Overlays */}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgba(8,8,8,0.97)_0%,rgba(8,8,8,0.80)_50%,rgba(8,8,8,0.35)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-[#080808] to-transparent" />
      {/* Grid texture */}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(rgba(255,255,255,0.022)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.022)_1px,transparent_1px)] bg-[size:48px_48px]" />
      {/* Red left accent */}
      <div className="absolute left-0 top-[15%] -z-10 h-[55%] w-[3px] bg-gradient-to-b from-transparent via-primary to-transparent opacity-70" />

      {/* Top accent line */}
      <div
        className="absolute inset-x-0 top-0 h-[2px]"
        style={{ background: "linear-gradient(90deg, transparent, #C8102E 25%, #e8c97e 50%, #C8102E 75%, transparent)" }}
        aria-hidden="true"
      />

      <div className="mx-auto flex min-h-[70vh] max-w-7xl flex-col justify-center px-6 py-24 sm:px-8 lg:px-12">
        <ScrollReveal>
          {/* Eyebrow */}
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-primary/70" />
            <span className="font-accent text-[11px] uppercase tracking-[0.22em] text-primary">
              Recruit Talent
            </span>
          </div>

          {/* Country name */}
          <h1 className="mt-5 font-display text-[clamp(56px,10vw,120px)] font-bold leading-[0.92] tracking-tight text-white">
            {countryName}
          </h1>

          {/* Tagline */}
          <p className="mt-6 max-w-xl font-body text-[17px] leading-[1.75] text-white/60 md:text-lg">
            {heroTagline}
          </p>

          {/* CTA row */}
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button href="/contact" icon={ArrowRight}>
              Submit Hiring Request
            </Button>
            <div className="flex items-center gap-2 rounded-full border border-white/[0.10] bg-white/[0.05] px-4 py-2.5 backdrop-blur-sm">
              <ShieldCheck className="h-3.5 w-3.5 text-primary" />
              <span className="font-body text-[12px] font-medium text-white/50">
                POEPA Licensed · OP &amp; HRD / 5176 / SKT
              </span>
            </div>
          </div>

          {/* Mini stats */}
          <div className="mt-12 flex items-center gap-8 border-t border-white/[0.08] pt-8">
            <div>
              <p className="font-display text-[36px] font-bold leading-none text-primary">05</p>
              <p className="mt-1 font-accent text-[10px] uppercase tracking-[0.16em] text-white/35">Gulf Markets</p>
            </div>
            <div className="h-8 w-px bg-white/[0.08]" />
            <div>
              <p className="font-display text-[36px] font-bold leading-none text-primary">09</p>
              <p className="mt-1 font-accent text-[10px] uppercase tracking-[0.16em] text-white/35">Compliance Stages</p>
            </div>
            <div className="h-8 w-px bg-white/[0.08]" />
            <div>
              <p className="font-display text-[36px] font-bold leading-none text-primary">72h</p>
              <p className="mt-1 font-accent text-[10px] uppercase tracking-[0.16em] text-white/35">Shortlist Turnaround</p>
            </div>
          </div>
        </ScrollReveal>
      </div>

      {/* Flag — bottom right watermark */}
      {flagSvg && !heroImage && (
        <div className="absolute bottom-8 right-8 h-24 w-36 opacity-10" aria-hidden="true">
          {flagSvg}
        </div>
      )}
    </section>
  );
}