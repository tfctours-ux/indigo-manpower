"use client";

import { ArrowRight, MapPin, Building2, Users } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import Image from "next/image";

const countries = [
  {
    name: "Saudi Arabia",
    href: "/recruit/saudi-arabia",
    industries: "Construction · Hospitality · Engineering · Healthcare",
    positions: "400+",
    employers: "60+",
    accent: "#0D8F4F",
    image: "/images/countries/saudi-arabia.jpg",
  },
  {
    name: "Qatar",
    href: "/recruit/qatar",
    industries: "Facilities · Retail · Security · Technical Trades",
    positions: "200+",
    employers: "35+",
    accent: "#8A1538",
    image: "/images/countries/qatar.jpg",
  },
  {
    name: "UAE",
    href: "/recruit/uae",
    industries: "Retail · Hotels · Restaurants · Management",
    positions: "300+",
    employers: "50+",
    accent: "#00732F",
    image: "/images/countries/uae.jpg",
  },
  {
    name: "Oman",
    href: "/recruit/oman",
    industries: "Agriculture · Construction · Maintenance · Security",
    positions: "120+",
    employers: "20+",
    accent: "#DB161B",
    image: "/images/countries/oman.jpg",
  },
  {
    name: "Bahrain",
    href: "/recruit/bahrain",
    industries: "Hospitality · Office Staff · Skilled Labour · Services",
    positions: "80+",
    employers: "15+",
    accent: "#CE1126",
    image: "/images/countries/bahrain.jpg",
  },
];

export function CountriesSection() {
  return (
    <section
      id="countries"
      className="relative overflow-hidden bg-[#0c0c0f] py-28 text-white md:py-36"
    >
      {/* Ambient red glows */}
      <div
        className="pointer-events-none absolute -left-40 -top-40 h-[600px] w-[600px] rounded-full opacity-30"
        style={{ background: "radial-gradient(circle, rgba(200,16,46,0.22) 0%, transparent 65%)" }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-32 -right-32 h-[480px] w-[480px] rounded-full opacity-20"
        style={{ background: "radial-gradient(circle, rgba(200,16,46,0.18) 0%, transparent 65%)" }}
        aria-hidden="true"
      />

      {/* Top accent line */}
      <div
        className="absolute inset-x-0 top-0 h-[2px]"
        style={{
          background:
            "linear-gradient(90deg, transparent, #C8102E 25%, #e8c97e 50%, #C8102E 75%, transparent)",
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* ── Section header ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-primary/70" />
              <span className="font-accent text-[13px] uppercase tracking-[0.2em] text-primary">
                We Operate In
              </span>
            </div>
            <h2 className="mt-4 font-display text-[clamp(34px,5vw,62px)] font-semibold leading-[1.05] tracking-[-0.005em] text-white">
              5 Gulf Nations.{" "}
              <span className="text-white/50">Hundreds of Employers.</span>
              <br />
              <em className="not-italic text-primary">Thousands of Opportunities.</em>
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
            <span className="font-body text-[13px] font-semibold text-white/70">
              Actively Placing
            </span>
          </div>
        </motion.div>

        {/* ── Country cards ── */}
        <div className="mt-14 flex snap-x gap-4 overflow-x-auto pb-4 lg:grid lg:grid-cols-5 lg:overflow-visible lg:pb-0">
          {countries.map((country, i) => (
            <motion.article
              key={country.name}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ delay: i * 0.09, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="group relative min-w-[230px] snap-start overflow-hidden rounded-2xl lg:min-w-0"
              style={{ aspectRatio: "3/4" }}
            >
              {/* ── Full-bleed background image ── */}
              <Image
                src={country.image}
                alt={country.name}
                fill
                sizes="(max-width: 1024px) 230px, 20vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />

              {/* ── Permanent dark scrim — heavier at bottom for text ── */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/20" />

              {/* ── Country-accent tint on hover ── */}
              <div
                className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-20"
                style={{ background: `linear-gradient(to top, ${country.accent}, transparent 60%)` }}
                aria-hidden="true"
              />

              {/* ── Animated top border in country colour ── */}
              <div
                className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 rounded-t-2xl transition-transform duration-500 group-hover:scale-x-100"
                style={{ background: `linear-gradient(90deg, ${country.accent}, transparent)` }}
                aria-hidden="true"
              />

              {/* ── Ring border ── */}
              <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/10 transition-all duration-500 group-hover:ring-white/20" />

              {/* ── Content ── */}
              <div className="absolute inset-0 z-10 flex flex-col justify-between p-5">

                {/* Top: flag + live dot */}
                {/* <div className="flex items-start justify-between">
                  <div className="overflow-hidden rounded-md shadow-lg ring-1 ring-white/15 transition-transform duration-300 group-hover:-translate-y-0.5">
                    <CountryFlag country={country.name} className="h-9 w-[54px]" />
                  </div>
                   
                  <span className="rounded-full border border-white/15 bg-black/40 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-white/60 backdrop-blur-sm">
                    #{String(i + 1).padStart(2, "0")}
                  </span>
                </div> */}

                {/* Bottom: all text */}
                <div>
                  {/* Country name */}
                  <h3 className="font-display text-[22px] font-bold leading-tight tracking-tight text-white drop-shadow-[0_1px_8px_rgba(0,0,0,0.8)]">
                    {country.name}
                  </h3>

                  {/* Divider */}
                  <div
                    className="my-3 h-px w-full origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100"
                    style={{ background: `linear-gradient(90deg, ${country.accent}80, transparent)` }}
                  />
                  <div className="h-px w-full bg-white/10 -mt-3 transition-opacity duration-300 group-hover:opacity-0" />

                  {/* Stats row */}
                  <div className="mt-3 grid grid-cols-2 gap-2">
                    <div>
                      <div className="flex items-center gap-1">
                        <Building2 className="h-2.5 w-2.5 text-primary/80" />
                        <span className="font-accent text-[10px] uppercase tracking-[0.12em] text-white/55">
                          Employers
                        </span>
                      </div>
                      <span className="font-display text-[18px] font-bold leading-tight text-white tabular-nums">
                        {country.employers}
                      </span>
                    </div>
                    <div>
                      <div className="flex items-center gap-1">
                        <Users className="h-2.5 w-2.5 text-primary/80" />
                        <span className="font-accent text-[10px] uppercase tracking-[0.12em] text-white/55">
                          Positions
                        </span>
                      </div>
                      <span className="font-display text-[18px] font-bold leading-tight text-white tabular-nums">
                        {country.positions}
                      </span>
                    </div>
                  </div>

                  {/* Industries */}
                  <div className="mt-3 flex items-start gap-1.5">
                    <MapPin className="mt-0.5 h-2.5 w-2.5 flex-shrink-0 text-primary/70" />
                    <p className="font-body text-[11px] leading-[1.6] text-white/60">
                      {country.industries}
                    </p>
                  </div>

                  {/* CTA — slides up on hover */}
                  <div className="mt-4 translate-y-2 opacity-0 transition-all duration-400 group-hover:translate-y-0 group-hover:opacity-100">
                    <Link
                      href={country.href}
                      className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 font-body text-[11px] font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:bg-white/20"
                    >
                      View Opportunities
                      <ArrowRight className="h-3 w-3" />
                    </Link>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* ── Bottom strip ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.45, duration: 0.6 }}
          className="mt-12 flex flex-wrap items-center justify-between gap-6 rounded-2xl border border-white/[0.06] bg-white/[0.025] px-8 py-6 backdrop-blur-sm"
        >
          <p className="font-body text-[14px] leading-relaxed text-white/60">
            Placements across all 5 nations, fully compliant with POEPA regulations.
          </p>
          <Link
            href="/recruit"
            className="group inline-flex items-center gap-2.5 rounded-full border border-primary/40 bg-primary/10 px-6 py-2.5 font-body text-[13px] font-semibold text-primary transition-all duration-300 hover:border-primary hover:bg-primary hover:text-white"
          >
            Start Recruiting
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
