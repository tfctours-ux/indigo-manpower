"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { CountryFlag } from "@/components/layout/CountryFlag";
import { countriesServed } from "@/lib/constants";

interface CountryMegaMenuProps {
  open: boolean;
}

export function CountryMegaMenu({ open }: CountryMegaMenuProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -8, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -8, scale: 0.97 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="absolute left-1/2 top-full min-w-[360px] -translate-x-1/2 pt-4"
        >
          {/* Arrow */}
          <div
            className="absolute left-1/2 top-[10px] h-2.5 w-2.5 -translate-x-1/2 rotate-45 border-l border-t border-black/[0.06] bg-white dark:border-white/[0.07] dark:bg-[#141414]"
            aria-hidden="true"
          />

          <div
            role="menu"
            aria-label="Recruit talent by country"
            className="overflow-hidden rounded-2xl border border-black/[0.06] bg-white shadow-[0_12px_48px_rgba(0,0,0,0.12),0_2px_8px_rgba(0,0,0,0.06)] dark:border-white/[0.07] dark:bg-[#141414] dark:shadow-[0_12px_48px_rgba(0,0,0,0.6)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-black/[0.05] px-5 py-3.5 dark:border-white/[0.05]">
              <p className="font-accent text-[11px] uppercase tracking-[0.15em] text-charcoal/40 dark:text-white/35">
                Recruit By Country
              </p>
              <span className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                <span className="font-body text-[10px] text-charcoal/35 dark:text-white/30">Actively placing</span>
              </span>
            </div>

            {/* Country list */}
            <div className="p-2">
              {countriesServed.map((country, i) => (
                <Link
                  key={country.slug}
                  href={country.href}
                  role="menuitem"
                  className="group flex items-center gap-3 rounded-xl px-3 py-2.5 transition-all duration-200 hover:bg-black/[0.03] dark:hover:bg-white/[0.04]"
                >
                  {/* Flag */}
                  <div className="relative flex-shrink-0 overflow-hidden rounded-md shadow-sm ring-1 ring-black/[0.08] dark:ring-white/[0.08] transition-transform duration-300 group-hover:scale-105">
                    <CountryFlag country={country.name} className="h-6 w-9" />
                  </div>

                  {/* Name */}
                  <span className="font-body text-[13px] font-medium text-charcoal/75 transition-colors group-hover:text-primary dark:text-white/70 dark:group-hover:text-white">
                    {country.name}
                  </span>

                  {/* Arrow */}
                  <ArrowUpRight className="ml-auto h-3.5 w-3.5 flex-shrink-0 translate-x-1 opacity-0 text-primary transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100" />
                </Link>
              ))}
            </div>

            {/* Footer */}
            <Link
              href="/recruit"
              className="group flex items-center justify-between border-t border-black/[0.05] px-5 py-3.5 transition-colors hover:bg-primary/[0.03] dark:border-white/[0.05] dark:hover:bg-white/[0.03]"
            >
              <span className="font-accent text-[11px] uppercase tracking-[0.14em] text-charcoal/40 transition-colors group-hover:text-primary dark:text-white/35 dark:group-hover:text-white">
                View All Countries
              </span>
              <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/8 text-primary transition-all group-hover:bg-primary group-hover:text-white">
                <ArrowUpRight className="h-3 w-3" />
              </div>
            </Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}