"use client";

import { ArrowRight, Clock, MapPin } from "lucide-react";
import type { JobListing } from "@/types";

interface JobCardProps {
  job: JobListing;
  onApply: (job: JobListing) => void;
}

export function JobCard({ job, onApply }: JobCardProps) {
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-black/[0.07] bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_48px_rgba(0,0,0,0.10)] dark:border-white/[0.07] dark:bg-[#141414]">

      {/* Animated top border */}
      <div className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-primary transition-transform duration-500 group-hover:scale-x-100" />

      {/* Card body */}
      <div className="flex flex-1 flex-col p-6">

        {/* Top row: category + country badge */}
        <div className="flex items-start justify-between gap-3">
          <p className="font-accent text-[10px] uppercase tracking-[0.18em] text-primary">
            {job.category}
          </p>
          <span className="shrink-0 rounded-full border border-primary/20 bg-primary/[0.07] px-3 py-1 font-accent text-[10px] uppercase tracking-[0.12em] text-primary">
            {job.country}
          </span>
        </div>

        {/* Title */}
        <h2 className="mt-3 font-display text-[20px] font-bold leading-snug text-charcoal dark:text-white">
          {job.title}
        </h2>

        {/* Salary */}
        <p className="mt-2 font-display text-[26px] font-bold leading-none tracking-tight text-charcoal dark:text-white">
          {job.salary}
        </p>

        {/* Divider */}
        <div className="my-4 h-px bg-black/[0.05] dark:bg-white/[0.05]" />

        {/* Meta */}
        <div className="flex flex-col gap-2">
          <span className="flex items-center gap-2 font-body text-[13px] text-warm-gray dark:text-white/45">
            <MapPin className="h-3.5 w-3.5 text-primary/70" aria-hidden="true" />
            {job.country}
          </span>
          <span className="flex items-center gap-2 font-body text-[13px] text-warm-gray dark:text-white/45">
            <Clock className="h-3.5 w-3.5 text-primary/70" aria-hidden="true" />
            Visa processing: {job.processingTime}
          </span>
        </div>

        {/* Description */}
        <p className="mt-4 line-clamp-2 font-body text-[13px] leading-[1.75] text-warm-gray dark:text-white/40">
          {job.description}
        </p>

        {/* CTA */}
        <div className="mt-auto pt-6">
          <button
            type="button"
            onClick={() => onApply(job)}
            className="group/btn inline-flex w-full items-center justify-center gap-2 rounded-full border border-black/[0.08] bg-black/[0.02] py-2.5 font-body text-[13px] font-semibold text-charcoal transition-all duration-300 hover:border-primary/40 hover:bg-primary hover:text-white dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-white dark:hover:border-primary dark:hover:bg-primary"
          >
            Apply Now
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:translate-x-1" />
          </button>
        </div>
      </div>
    </article>
  );
}