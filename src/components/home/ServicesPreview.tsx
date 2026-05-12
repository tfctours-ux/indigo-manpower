"use client";

import {
  ArrowRight,
  FileCheck,
  Fingerprint,
  Headphones,
  Plane,
  Search,
  Stethoscope,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

const services: Array<{
  icon: LucideIcon;
  title: string;
  description: string;
  tag: string;
}> = [
  {
    icon: Search,
    title: "Talent Sourcing",
    description:
      "We identify and pre-screen qualified candidates across Pakistan for your specific role requirements.",
    tag: "Step 01",
  },
  {
    icon: FileCheck,
    title: "Document Verification",
    description:
      "From demand letters to power of attorney, we handle every legal document with precision.",
    tag: "Step 02",
  },
  {
    icon: Stethoscope,
    title: "Medical Testing",
    description:
      "All candidates undergo certified medical examinations before deployment.",
    tag: "Step 03",
  },
  {
    icon: Fingerprint,
    title: "Biometric Clearance",
    description:
      "We manage fingerprint scanning and NADRA verification for seamless processing.",
    tag: "Step 04",
  },
  {
    icon: Plane,
    title: "Visa & Ticketing",
    description:
      "Full VISA endorsement support and ticketing coordination handled in-house.",
    tag: "Step 05",
  },
  {
    icon: Headphones,
    title: "Post-Deployment Support",
    description:
      "Our team stays engaged with both employer and worker even after deployment.",
    tag: "Step 06",
  },
];

function ServiceCard({
  service,
  index,
}: {
  service: (typeof services)[number];
  index: number;
}) {
  const Icon = service.icon;
  return (
    <ScrollReveal delay={index * 0.07}>
      <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-black/[0.07] bg-white shadow-[0_2px_12px_rgba(0,0,0,0.05)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_16px_48px_rgba(0,0,0,0.1)] dark:border-white/[0.07] dark:bg-[#1C1C1C] dark:hover:shadow-[0_16px_48px_rgba(0,0,0,0.4)]">

        {/* Top crimson bar — sweeps in on hover */}
        <div className="absolute inset-x-0 top-0 h-[2.5px] origin-left scale-x-0 rounded-t-2xl bg-gradient-to-r from-primary via-red-400 to-primary transition-transform duration-500 group-hover:scale-x-100" />

        {/* Subtle background wash on hover */}
        <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-primary/[0.025] to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

        <div className="flex flex-1 flex-col p-7">
          {/* Header row */}
          <div className="flex items-start justify-between gap-4">
            {/* Icon box */}
            <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl border border-primary/10 bg-primary/[0.07] text-primary transition-all duration-400 group-hover:border-primary/0 group-hover:bg-primary group-hover:text-white dark:bg-primary/10">
              <Icon className="h-5 w-5" aria-hidden="true" />
            </div>

            {/* Step tag */}
            <span className="mt-1 font-accent text-[13px] uppercase tracking-[0.12em] text-black/35 dark:text-white/55">
              {service.tag}
            </span>
          </div>

          {/* Title */}
          <h3 className="mt-5 font-dm-sans text-[18px] font-semibold leading-snug tracking-[-0.01em] text-charcoal dark:text-white">
            {service.title}
          </h3>

          {/* Divider */}
          <div className="mt-3 h-px w-8 bg-primary/30 transition-all duration-500 group-hover:w-full group-hover:bg-primary/20" />

          {/* Description */}
          <p className="mt-4 flex-1 font-dm-sans text-[15px] leading-[1.8] text-warm-gray dark:text-white/70">
            {service.description}
          </p>

          {/* Learn more link — appears on hover */}
          <div className="mt-6 flex items-center gap-1.5 overflow-hidden">
            <span className="font-dm-sans text-[12px] font-semibold tracking-wide text-primary opacity-0 transition-all duration-300 -translate-x-3 group-hover:translate-x-0 group-hover:opacity-100">
              Learn more
            </span>
            <ArrowRight className="h-3.5 w-3.5 text-primary opacity-0 transition-all duration-300 -translate-x-3 group-hover:translate-x-0 group-hover:opacity-100 delay-75" />
          </div>
        </div>
      </div>
    </ScrollReveal>
  );
}

export function ServicesPreview() {
  return (
    <section
      id="services-preview"
      className="relative overflow-hidden bg-[#F8F5F0] py-28 dark:bg-[#111111] md:py-36"
    >
      {/* Dot-grid texture */}
      <div className="absolute inset-0 dot-grid opacity-50 dark:opacity-20" />

      {/* Large radial glow — top center */}
      <div
        className="pointer-events-none absolute inset-x-0 -top-40 mx-auto h-[500px] w-full max-w-2xl rounded-full"
        style={{ background: "radial-gradient(ellipse, rgba(200,16,46,0.07) 0%, transparent 70%)" }}
        aria-hidden="true"
      />

      {/* Top gradient line */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/25 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Section header */}
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <motion.div
            className="max-w-2xl"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Eyebrow */}
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-primary/70" />
              <span className="font-dm-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">
                What We Do
              </span>
            </div>

            {/* Headline */}
            <h2 className="mt-4 font-display text-[clamp(32px,4.5vw,52px)] font-semibold leading-[1.08] tracking-[-0.005em] text-charcoal dark:text-white">
              End-to-End Overseas Recruitment,{" "}
              <span className="italic text-primary">Built for Excellence</span>
            </h2>

            <p className="mt-5 max-w-lg font-dm-sans text-[16px] leading-[1.75] text-warm-gray dark:text-white/75">
              A complete recruitment desk for employers who expect speed,
              compliance, and carefully screened Pakistani talent.
            </p>
          </motion.div>

          {/* CTA — desktop */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="hidden md:block"
          >
            <Link
              href="/services"
              className="group inline-flex h-12 items-center gap-2.5 rounded-full border border-black/10 bg-white px-7 font-dm-sans text-[13px] font-semibold text-charcoal shadow-sm transition-all duration-300 hover:border-primary/30 hover:bg-primary/5 hover:text-primary hover:scale-[1.02] dark:border-white/10 dark:bg-white/[0.04] dark:text-white dark:hover:border-white/20 dark:hover:bg-white/[0.07]"
            >
              View All Services
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </div>

        {/* Cards grid */}
        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <ServiceCard key={service.title} service={service} index={index} />
          ))}
        </div>

        {/* Mobile CTA */}
        <div className="mt-12 flex justify-center md:hidden">
          <Link
            href="/services"
            className="group inline-flex h-12 items-center gap-2.5 rounded-full border border-black/10 bg-white px-7 font-dm-sans text-[13px] font-semibold text-charcoal shadow-sm transition-all duration-300 hover:border-primary/30 hover:bg-primary/5 hover:text-primary dark:border-white/10 dark:bg-white/[0.04] dark:text-white"
          >
            View All Services
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
