"use client";

import { ChevronDown, Search, SlidersHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";

export interface JobFilterState {
  search: string;
  country: string;
  category: string;
  type: string;
}

interface JobFilterBarProps {
  categories: string[];
  countries: readonly string[];
  filters: JobFilterState;
  types: readonly string[];
  onChange: (filters: JobFilterState) => void;
  onSearch: () => void;
}

function SelectField({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: readonly string[];
  onChange: (value: string) => void;
}) {
  return (
    <label className="relative flex min-w-[160px] flex-1 flex-col gap-1.5">
      <span className="font-accent text-[10px] uppercase tracking-[0.18em] text-charcoal/35 dark:text-white/30">
        {label}
      </span>
      <div className="relative">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={cn(
            "h-11 w-full appearance-none rounded-xl border border-black/[0.07] bg-black/[0.02] pl-4 pr-9 font-body text-[13px] font-medium text-charcoal outline-none transition-all duration-200",
            "focus:border-primary/50 focus:bg-white focus:ring-2 focus:ring-primary/15",
            "dark:border-white/[0.07] dark:bg-white/[0.04] dark:text-white dark:focus:bg-white/[0.07]",
          )}
        >
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <ChevronDown
          className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-primary/60"
          aria-hidden="true"
        />
      </div>
    </label>
  );
}

export function JobFilterBar({ categories, countries, filters, types, onChange, onSearch }: JobFilterBarProps) {
  const updateFilter = (key: keyof JobFilterState, value: string) => {
    onChange({ ...filters, [key]: value });
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-black/[0.07] bg-white shadow-sm dark:border-white/[0.07] dark:bg-[#141414]">
      {/* Header bar */}
      <div className="flex items-center gap-2 border-b border-black/[0.05] px-5 py-3 dark:border-white/[0.05]">
        <SlidersHorizontal className="h-3.5 w-3.5 text-primary" />
        <span className="font-accent text-[10px] uppercase tracking-[0.18em] text-charcoal/40 dark:text-white/30">
          Filter Opportunities
        </span>
      </div>

      <div className="flex flex-col gap-4 p-5 xl:flex-row xl:items-end">
        {/* Search */}
        <label className="relative flex min-w-[240px] flex-[1.4] flex-col gap-1.5">
          <span className="font-accent text-[10px] uppercase tracking-[0.18em] text-charcoal/35 dark:text-white/30">
            Search
          </span>
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-primary/60"
              aria-hidden="true"
            />
            <input
              type="search"
              value={filters.search}
              onChange={(e) => updateFilter("search", e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && onSearch()}
              placeholder="Job title, country, or keyword…"
              className={cn(
                "h-11 w-full rounded-xl border border-black/[0.07] bg-black/[0.02] pl-10 pr-4 font-body text-[13px] text-charcoal outline-none transition-all duration-200",
                "placeholder:text-charcoal/30 focus:border-primary/50 focus:bg-white focus:ring-2 focus:ring-primary/15",
                "dark:border-white/[0.07] dark:bg-white/[0.04] dark:text-white dark:placeholder:text-white/25 dark:focus:bg-white/[0.07]",
              )}
            />
          </div>
        </label>

        <SelectField label="Country" value={filters.country} options={["All", ...countries]} onChange={(v) => updateFilter("country", v)} />
        <SelectField label="Category" value={filters.category} options={["All", ...categories]} onChange={(v) => updateFilter("category", v)} />
        <SelectField label="Type" value={filters.type} options={["All", ...types]} onChange={(v) => updateFilter("type", v)} />

        {/* Search button */}
        <button
          type="button"
          onClick={onSearch}
          className="group inline-flex h-11 shrink-0 items-center gap-2 rounded-xl bg-primary px-6 font-body text-[13px] font-semibold text-white transition-all duration-300 hover:bg-primary/90 hover:shadow-[0_4px_16px_rgba(200,16,46,0.35)]"
        >
          <Search className="h-3.5 w-3.5" aria-hidden="true" />
          Search Jobs
        </button>
      </div>
    </div>
  );
}