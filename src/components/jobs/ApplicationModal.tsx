"use client";

import { ArrowRight, Briefcase, Clock, MapPin, X } from "lucide-react";
import type { JobListing } from "@/types";
import Link from "next/link";

interface ApplicationModalProps {
  job: JobListing | null;
  onClose: () => void;
}

export function ApplicationModal({ job, onClose }: ApplicationModalProps) {
  if (!job) return null;

  const contactHref = `/contact?role=${encodeURIComponent(job.title)}&country=${encodeURIComponent(job.country)}`;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center px-4 py-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="job-application-title"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal panel */}
      <div className="relative w-full max-w-md overflow-hidden rounded-3xl border border-black/[0.07] bg-white shadow-[0_32px_80px_rgba(0,0,0,0.22)] dark:border-white/[0.08] dark:bg-[#141414]">

        {/* Red top accent */}
        <div className="h-[2px] bg-gradient-to-r from-transparent via-primary to-transparent" />

        <div className="p-7">
          {/* Close */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close application details"
            className="absolute right-5 top-5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/[0.08] text-charcoal/50 transition-all hover:border-primary/30 hover:text-primary dark:border-white/[0.08] dark:text-white/40"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          {/* Eyebrow */}
          <div className="flex items-center gap-2">
            <span className="h-px w-6 bg-primary/60" />
            <p className="font-accent text-[10px] uppercase tracking-[0.2em] text-primary">
              Apply through IndiGo
            </p>
          </div>

          {/* Title */}
          <h2
            id="job-application-title"
            className="mt-3 pr-10 font-display text-[26px] font-bold leading-tight text-charcoal dark:text-white"
          >
            {job.title}
          </h2>

          {/* Meta chips */}
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="flex items-center gap-1.5 rounded-full border border-black/[0.07] bg-black/[0.02] px-3 py-1.5 font-body text-[12px] text-warm-gray dark:border-white/[0.07] dark:bg-white/[0.04] dark:text-white/50">
              <MapPin className="h-3 w-3 text-primary/70" aria-hidden="true" />
              {job.country}
            </span>
            <span className="flex items-center gap-1.5 rounded-full border border-black/[0.07] bg-black/[0.02] px-3 py-1.5 font-body text-[12px] text-warm-gray dark:border-white/[0.07] dark:bg-white/[0.04] dark:text-white/50">
              <Briefcase className="h-3 w-3 text-primary/70" aria-hidden="true" />
              {job.category} · {job.type}
            </span>
            <span className="flex items-center gap-1.5 rounded-full border border-black/[0.07] bg-black/[0.02] px-3 py-1.5 font-body text-[12px] text-warm-gray dark:border-white/[0.07] dark:bg-white/[0.04] dark:text-white/50">
              <Clock className="h-3 w-3 text-primary/70" aria-hidden="true" />
              Visa: {job.processingTime}
            </span>
          </div>

          {/* Divider */}
          <div className="my-5 h-px bg-black/[0.05] dark:bg-white/[0.05]" />

          {/* Body */}
          <p className="font-body text-[14px] leading-[1.8] text-warm-gray dark:text-white/45">
            Send your CV and contact details to the IndiGo team. Our recruitment
            desk will review your profile, confirm eligibility, and guide you
            through the legal processing steps.
          </p>

          {/* Actions */}
          <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
            <Link
              href={contactHref}
              className="group inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 font-body text-[13px] font-semibold text-white transition-all duration-300 hover:bg-primary/90 hover:shadow-[0_4px_16px_rgba(200,16,46,0.35)]"
            >
              Send Your CV
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex flex-1 items-center justify-center rounded-full border border-black/[0.08] bg-black/[0.02] px-6 py-3 font-body text-[13px] font-semibold text-charcoal/70 transition-all duration-300 hover:border-black/[0.15] hover:bg-black/[0.04] dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-white/60"
            >
              Continue Browsing
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}