"use client";

import { useMemo, useState } from "react";
import type { JobListing } from "@/types";
import { ApplicationModal } from "@/components/jobs/ApplicationModal";
import { JobCard } from "@/components/jobs/JobCard";
import { JobFilterBar, type JobFilterState } from "@/components/jobs/JobFilterBar";
import { jobCategoryReferences, jobCountries, jobListings, jobTypes } from "@/lib/jobs";
import { SearchX } from "lucide-react";

const initialFilters: JobFilterState = { search: "", country: "All", category: "All", type: "All" };

function matchesSearch(job: JobListing, search: string) {
  const query = search.trim().toLowerCase();
  if (!query) return true;
  return [job.title, job.country, job.category, job.type, job.description]
    .join(" ").toLowerCase().includes(query);
}

export function JobExplorer() {
  const [draftFilters, setDraftFilters] = useState<JobFilterState>(initialFilters);
  const [activeFilters, setActiveFilters] = useState<JobFilterState>(initialFilters);
  const [selectedJob, setSelectedJob] = useState<JobListing | null>(null);

  const categories = useMemo(() => jobCategoryReferences.map((c) => c.title), []);

  const filteredJobs = useMemo(() => {
    return jobListings.filter((job) => {
      const countryOk = activeFilters.country === "All" || job.country === activeFilters.country;
      const categoryOk = activeFilters.category === "All" || job.category === activeFilters.category;
      const typeOk = activeFilters.type === "All" || job.type === activeFilters.type;
      return countryOk && categoryOk && typeOk && matchesSearch(job, activeFilters.search);
    });
  }, [activeFilters]);

  return (
    <section id="job-explorer" className="bg-offwhite py-20 dark:bg-[#0e0e0e] md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        <JobFilterBar
          categories={categories}
          countries={jobCountries}
          filters={draftFilters}
          types={jobTypes}
          onChange={setDraftFilters}
          onSearch={() => setActiveFilters(draftFilters)}
        />

        {/* Results header */}
        <div className="mt-10 flex flex-col gap-2 border-b border-black/[0.06] pb-6 sm:flex-row sm:items-end sm:justify-between dark:border-white/[0.06]">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-primary/70" />
              <p className="font-accent text-[11px] uppercase tracking-[0.22em] text-primary">
                Verified Openings
              </p>
            </div>
            <h2 className="mt-3 font-display text-[clamp(26px,4vw,44px)] font-bold leading-[1.06] text-charcoal dark:text-white">
              Active Gulf job listings
            </h2>
          </div>
          <p className="font-body text-[13px] text-charcoal/35 dark:text-white/30">
            Showing{" "}
            <span className="font-semibold text-charcoal dark:text-white">{filteredJobs.length}</span>
            {" "}of{" "}
            <span className="font-semibold text-charcoal dark:text-white">{jobListings.length}</span>
            {" "}roles
          </p>
        </div>

        {/* Job grid */}
        {filteredJobs.length > 0 ? (
          <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {filteredJobs.map((job) => (
              <JobCard key={job.id} job={job} onApply={setSelectedJob} />
            ))}
          </div>
        ) : (
          <div className="mt-10 flex flex-col items-center rounded-2xl border border-black/[0.06] bg-white py-16 text-center dark:border-white/[0.06] dark:bg-[#141414]">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/[0.07] text-primary dark:bg-primary/[0.12]">
              <SearchX className="h-6 w-6" aria-hidden="true" />
            </div>
            <h3 className="mt-5 font-display text-[22px] font-bold text-charcoal dark:text-white">
              No roles match this search.
            </h3>
            <p className="mt-2 max-w-sm font-body text-[14px] leading-relaxed text-warm-gray dark:text-white/40">
              Try another country, category, or skill type. IndiGo updates hiring requirements as employer demand arrives.
            </p>
          </div>
        )}
      </div>

      <ApplicationModal job={selectedJob} onClose={() => setSelectedJob(null)} />
    </section>
  );
}