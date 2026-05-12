"use client";

import {
  ClipboardCheck,
  Megaphone,
  ScanSearch,
  Stethoscope,
  MessagesSquare,
  FileStack,
  Fingerprint,
  Stamp,
  Plane,
  type LucideIcon,
} from "lucide-react";
import { motion } from "framer-motion";
import { recruitmentStages } from "@/lib/constants";

const icons: LucideIcon[] = [
  ClipboardCheck,
  Megaphone,
  ScanSearch,
  Stethoscope,
  MessagesSquare,
  FileStack,
  Fingerprint,
  Stamp,
  Plane,
];

const descriptions: Record<string, string> = {
  "01": "We begin with the required permission process through the Protector Office.",
  "02": "Approved roles are advertised through compliant channels to attract qualified workers.",
  "03": "Applications are reviewed and filtered against employer requirements.",
  "04": "Candidates complete certified medical checks before final consideration.",
  "05": "Trade tests and interviews validate skill, attitude, and role readiness.",
  "06": "Shortlisted workers move through identity and document verification.",
  "07": "Fingerprint scanning and biometric processing are coordinated for clearance.",
  "08": "Visa endorsement is managed with close attention to documentation accuracy.",
  "09": "Final reservation and ticketing bring candidates to deployment readiness.",
};

export function ProcessSection() {
  return (
    <section
      id="process"
      className="relative overflow-hidden bg-[#F8F5F0] py-28 dark:bg-[#0d0d0d] md:py-36"
    >
      {/* Dot-grid texture */}
      <div className="absolute inset-0 dot-grid opacity-40 dark:opacity-20" />

      {/* Radial glow */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 mx-auto h-[500px] w-full"
        style={{ background: "radial-gradient(ellipse 60% 50% at 50% 0%, rgba(200,16,46,0.06) 0%, transparent 100%)" }}
        aria-hidden="true"
      />

      {/* Top accent line */}
      <div
        className="absolute inset-x-0 top-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, rgba(200,16,46,0.25), transparent)" }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center text-center"
        >
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-primary/70" />
            <span className="font-bebas text-[15px] uppercase tracking-[0.16em] text-primary">
              How It Works
            </span>
            <span className="h-px w-8 bg-primary/70" />
          </div>
          <h2 className="mt-4 font-cormorant text-[clamp(32px,4.5vw,54px)] font-semibold leading-[1.08] tracking-[-0.005em] text-charcoal dark:text-white">
            Our 9-Step Recruitment Process
          </h2>
          <p className="mt-4 max-w-xl font-dm-sans text-[16px] leading-[1.75] text-warm-gray dark:text-white/75">
            A disciplined workflow that moves employer demand from legal permission through final ticketing, with zero corners cut.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative mt-20">

          {/* Central vertical spine (desktop) */}
          <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-px lg:block">
            <div className="h-full w-full bg-gradient-to-b from-primary/30 via-primary/15 to-transparent" />
          </div>

          <div className="space-y-8 lg:space-y-0">
            {recruitmentStages.map((stage, index) => {
              const Icon = icons[index];
              const isLeft = index % 2 === 0;

              return (
                <motion.div
                  key={stage.step}
                  initial={{ opacity: 0, x: isLeft ? -32 : 32 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ delay: index * 0.06, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className={`relative flex items-center gap-6 lg:gap-0 ${
                    isLeft ? "lg:flex-row" : "lg:flex-row-reverse"
                  }`}
                >
                  {/* Card half */}
                  <div className={`w-full lg:w-[calc(50%-40px)] ${isLeft ? "lg:pr-8" : "lg:pl-8"}`}>
                    <div className="group relative overflow-hidden rounded-2xl border border-black/[0.07] bg-white shadow-[0_2px_12px_rgba(0,0,0,0.05)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(0,0,0,0.1)] dark:border-white/[0.07] dark:bg-[#1C1C1C] dark:hover:shadow-[0_12px_40px_rgba(0,0,0,0.4)]">

                      {/* Top sweep bar */}
                      <div className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 rounded-t-2xl bg-gradient-to-r from-primary to-transparent transition-transform duration-500 group-hover:scale-x-100" />

                      {/* Ghost step number */}
                      <span className="pointer-events-none absolute right-5 top-2 select-none font-bebas text-[80px] leading-none text-primary/[0.06] dark:text-primary/[0.1]">
                        {stage.step}
                      </span>

                      <div className="relative z-10 p-7">
                        {/* Icon + step pill row */}
                        <div className="flex items-center gap-4">
                          <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl border border-primary/10 bg-primary/[0.07] text-primary transition-all duration-400 group-hover:border-primary/0 group-hover:bg-primary group-hover:text-white dark:bg-primary/10">
                            <Icon className="h-5 w-5" aria-hidden="true" />
                          </div>
                          <span className="font-bebas text-[14px] uppercase tracking-[0.14em] text-primary/80">
                            Step {stage.step}
                          </span>
                        </div>

                        {/* Title */}
                        <h3 className="mt-4 font-dm-sans text-[19px] font-semibold leading-snug tracking-[-0.01em] text-charcoal dark:text-white">
                          {stage.title}
                        </h3>

                        {/* Animated rule */}
                        <div className="mt-3 h-px w-8 bg-primary/30 transition-all duration-500 group-hover:w-full group-hover:bg-primary/15" />

                        {/* Description */}
                        <p className="mt-3 font-dm-sans text-[15px] leading-[1.75] text-warm-gray dark:text-white/70">
                          {descriptions[stage.step]}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Centre node (desktop only) */}
                  <div className="absolute left-1/2 hidden -translate-x-1/2 lg:flex">
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.06 + 0.2, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      className="relative flex h-10 w-10 items-center justify-center rounded-full border-2 border-primary bg-white shadow-[0_0_0_4px_rgba(200,16,46,0.12)] dark:bg-[#0d0d0d]"
                    >
                      <span className="font-bebas text-[13px] tracking-wide text-primary">
                        {stage.step}
                      </span>
                    </motion.div>
                  </div>

                  {/* Empty half for zigzag */}
                  <div className="hidden lg:block lg:w-[calc(50%-40px)]" />
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Bottom completion badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-16 flex justify-center"
        >
          <div className="inline-flex items-center gap-3 rounded-full border border-emerald-200 bg-emerald-50 px-6 py-3 dark:border-emerald-800/40 dark:bg-emerald-900/20">
            <Plane className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
            <span className="font-dm-sans text-[13px] font-semibold text-emerald-700 dark:text-emerald-400">
              Worker Deployed — Mission Complete
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
