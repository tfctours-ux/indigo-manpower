"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  BriefcaseBusiness,
  ChevronLeft,
  ChevronRight,
  Globe2,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

interface HeroSlide {
  eyebrow: string;
  title: string;
  accent: string;
  body: string;
  image: string;
  alt: string;
  metric: string;
  metricLabel: string;
}

const SLIDE_DURATION = 5000;

const heroSlides: HeroSlide[] = [
  {
    eyebrow: "Licensed Overseas Recruitment",
    title: "Pakistan's workforce, placed with",
    accent: "Gulf confidence.",
    body: "IndiGo Manpower Promoters connects verified Pakistani talent with employers across Saudi Arabia, Qatar, UAE, Oman, and Bahrain through a compliant, government-registered process.",
    image: "/images/hero-img.webp",
    alt: "Saudi Arabia national flag",
    metric: "OP & HRD / 5176 / SKT",
    metricLabel: "Government License",
  },
  {
    eyebrow: "Saudi Arabia Recruitment Desk",
    title: "Ready manpower for",
    accent: "Vision 2030 hiring.",
    body: "From construction and engineering to hospitality, healthcare, and security, we help Saudi employers move from demand letter to deployment with speed and discipline.",
    image: "/images/hero-img-2.webp",
    alt: "Al-Masjid an-Nabawi in Madinah, Saudi Arabia",
    metric: "72hr",
    metricLabel: "Screening Turnaround",
  },
  {
    eyebrow: "End-to-End Processing",
    title: "Every document, interview, and visa step",
    accent: "handled carefully.",
    body: "Our team manages advertisement, shortlisting, medicals, document verification, visa endorsement, and ticketing so employers receive workers who are ready to mobilize.",
    image: "/images/hero-img-3.webp",
    alt: "Kaaba in Makkah during pilgrimage",
    metric: "09",
    metricLabel: "Compliance Stages",
  },
];

const trustBadges: Array<{ icon: LucideIcon; label: string }> = [
  { icon: ShieldCheck, label: "POEPA Certified" },
  { icon: BadgeCheck, label: "Gov. Licensed" },
  { icon: BriefcaseBusiness, label: "Employer-Focused" },
];

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [progressKey, setProgressKey] = useState(0);
  const activeSlide = heroSlides[activeIndex];

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % heroSlides.length);
      setProgressKey((k) => k + 1);
    }, SLIDE_DURATION);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const goToSlide = (index: number) => {
    setActiveIndex((index + heroSlides.length) % heroSlides.length);
    setProgressKey((k) => k + 1);
  };

  return (
    <section
      id="home"
      className="relative isolate min-h-[calc(100svh-5rem)] overflow-hidden bg-[--color-charcoal] text-white dark:bg-[--color-dark-surface]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* ── Background image with crossfade ── */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeSlide.image}
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 -z-20"
        >
          <Image
            src={activeSlide.image}
            alt={activeSlide.alt}
            fill
            priority={activeIndex === 0}
            sizes="100vw"
            className="object-cover object-center"
          />
        </motion.div>
      </AnimatePresence>

      {/* ── Layered overlays for depth ── */}
      {/* Primary gradient: stronger on left for text legibility */}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgba(10,10,14,0.96)_0%,rgba(10,10,14,0.82)_45%,rgba(10,10,14,0.30)_75%,rgba(10,10,14,0.10)_100%)]" />
      {/* Bottom vignette */}
      <div className="absolute inset-x-0 bottom-0 -z-10 h-56 bg-gradient-to-t from-[#0a0a0e] via-[rgba(10,10,14,0.6)] to-transparent" />
      {/* Subtle top bar */}
      <div className="absolute inset-x-0 top-0 -z-10 h-20 bg-gradient-to-b from-[rgba(10,10,14,0.55)] to-transparent" />
      {/* Fine grid texture */}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:48px_48px]" />

      {/* ── Decorative red accent bar (left edge) ── */}
      <div className="absolute left-0 top-[10%] -z-10 h-[55%] w-[3px] bg-gradient-to-b from-transparent via-[--color-primary] to-transparent opacity-70" />

      {/* ── Main content ── */}
      <div className="mx-auto flex min-h-[calc(100svh-5rem)] max-w-7xl flex-col justify-center px-6 py-20 sm:px-8 lg:px-12">

        {/* Slide counter pill */}
        <div className="mb-8 flex items-center gap-3">
          <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 backdrop-blur-sm">
            <span className="font-mono text-[11px] font-bold tabular-nums text-[--color-primary]">
              {String(activeIndex + 1).padStart(2, "0")}
            </span>
            <span className="text-white/25 text-[10px]">/</span>
            <span className="font-mono text-[11px] tabular-nums text-white/40">
              {String(heroSlides.length).padStart(2, "0")}
            </span>
          </div>

          {/* Progress bar */}
          <div className="h-px w-24 overflow-hidden rounded-full bg-white/15">
            <motion.div
              key={progressKey}
              initial={{ width: "0%" }}
              animate={{ width: isPaused ? undefined : "100%" }}
              transition={{ duration: SLIDE_DURATION / 1000, ease: "linear" }}
              className="h-full bg-[--color-primary]"
            />
          </div>
        </div>

        {/* Text block */}
        <div className="max-w-2xl xl:max-w-3xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSlide.eyebrow}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Eyebrow */}
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-[--color-primary]" aria-hidden="true" />
                <span className="font-accent text-xs uppercase tracking-[0.22em] text-[--color-primary]">
                  {activeSlide.eyebrow}
                </span>
              </div>

              {/* Heading */}
              <h1 className="mt-5 font-display text-[clamp(38px,6.5vw,84px)] font-bold leading-[1] tracking-tight text-white">
                {activeSlide.title}{" "}
                <em className="not-italic block text-[--color-primary]">
                  {activeSlide.accent}
                </em>
              </h1>

              {/* Body */}
              <p className="mt-6 max-w-xl font-body text-[15px] leading-[1.75] text-white/68 md:text-base">
                {activeSlide.body}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* CTAs */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href="/jobs"
              className="group inline-flex h-[52px] items-center justify-center gap-2.5 rounded-full bg-gradient-red px-7 font-body text-sm font-semibold text-white shadow-red transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
            >
              Find Overseas Jobs
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
            </Link>
            <Link
              href="/contact"
              className="group inline-flex h-[52px] items-center justify-center gap-2.5 rounded-full border border-white/18 bg-white/8 px-7 font-body text-sm font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:border-[--color-primary]/60 hover:bg-white/14"
            >
              <Globe2 className="h-4 w-4 text-[--color-primary]" />
              Recruit Global Talent
            </Link>
          </div>

          {/* Trust badges */}
          <div className="mt-7 flex flex-wrap gap-2">
            {trustBadges.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/7 px-3.5 py-1.5 font-body text-[11px] font-semibold uppercase tracking-widest text-white/60 backdrop-blur-sm"
              >
                <Icon className="h-3 w-3 text-[--color-primary]" aria-hidden="true" />
                {label}
              </div>
            ))}
          </div>
        </div>

        {/* ── Bottom bar: metric + nav ── */}
        <div className="mt-14 flex flex-col gap-6 border-t border-white/10 pt-7 lg:flex-row lg:items-end lg:justify-between">

          {/* Animated metric */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSlide.metric}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="flex items-end gap-4"
            >
              <span className="font-display text-[clamp(48px,7vw,72px)] font-bold leading-none text-[--color-primary]">
                {activeSlide.metric}
              </span>
              <span className="mb-1.5 font-body text-[11px] font-semibold uppercase tracking-[0.2em] text-white/50">
                {activeSlide.metricLabel}
              </span>
            </motion.div>
          </AnimatePresence>

          {/* Slide navigation */}
          <div className="flex items-center gap-4">
            <button
              type="button"
              aria-label="Previous banner"
              onClick={() => goToSlide(activeIndex - 1)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/14 bg-white/8 text-white transition-all duration-300 hover:border-[--color-primary]/80 hover:bg-[--color-primary] hover:text-white"
            >
              <ChevronLeft className="h-4.5 w-4.5" aria-hidden="true" />
            </button>

            <div className="flex items-center gap-2" aria-label="Slide indicators">
              {heroSlides.map((slide, index) => (
                <button
                  key={slide.image}
                  type="button"
                  aria-label={`Go to slide ${index + 1}: ${slide.eyebrow}`}
                  aria-current={index === activeIndex}
                  onClick={() => goToSlide(index)}
                  className={[
                    "rounded-full transition-all duration-400",
                    index === activeIndex
                      ? "h-2 w-9 bg-[--color-primary]"
                      : "h-2 w-2 bg-white/28 hover:bg-white/55",
                  ].join(" ")}
                />
              ))}
            </div>

            <button
              type="button"
              aria-label="Next banner"
              onClick={() => goToSlide(activeIndex + 1)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/14 bg-white/8 text-white transition-all duration-300 hover:border-[--color-primary]/80 hover:bg-[--color-primary] hover:text-white"
            >
              <ChevronRight className="h-4.5 w-4.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* ── Right-side decorative image thumbnail strip ── */}
      <div className="absolute right-6 top-1/2 hidden -translate-y-1/2 flex-col gap-3 xl:flex">
        {heroSlides.map((slide, index) => (
          <button
            key={slide.image}
            type="button"
            aria-label={`Jump to ${slide.eyebrow}`}
            onClick={() => goToSlide(index)}
            className={[
              "group relative h-16 w-24 overflow-hidden rounded-lg border-2 transition-all duration-300",
              index === activeIndex
                ? "border-[--color-primary] opacity-100 shadow-[0_0_16px_rgba(var(--color-primary-rgb),0.5)]"
                : "border-white/10 opacity-40 hover:opacity-70",
            ].join(" ")}
          >
            <Image
              src={slide.image}
              alt={slide.alt}
              fill
              sizes="96px"
              className="object-cover transition-transform duration-500 group-hover:scale-110"
            />
            {index === activeIndex && (
              <div className="absolute inset-0 bg-[--color-primary]/10" />
            )}
          </button>
        ))}
      </div>
    </section>
  );
}
