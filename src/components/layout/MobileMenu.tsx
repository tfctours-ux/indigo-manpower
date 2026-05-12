"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import type { Variants } from "framer-motion";
import { ChevronRight, Mail, MessageCircle, Phone, Plane, X } from "lucide-react";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { CountryFlag } from "@/components/layout/CountryFlag";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { Button } from "@/components/ui/Button";
import { editorialEase } from "@/lib/animations";
import { companyInfo, countriesServed, navigationLinks } from "@/lib/constants";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

const menuVariants: Variants = {
  closed: { x: "100%", opacity: 0 },
  open: { x: 0, opacity: 1 },
};

const itemVariants: Variants = {
  closed: { opacity: 0, x: 20 },
  open: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { delay: 0.08 + i * 0.055, duration: 0.38, ease: editorialEase },
  }),
};

export function MobileMenu({ open, onClose }: MobileMenuProps) {
  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm lg:hidden"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Drawer */}
          <motion.div
            variants={menuVariants}
            initial="closed"
            animate="open"
            exit="closed"
            transition={{ duration: 0.38, ease: editorialEase }}
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            className="fixed inset-y-0 right-0 z-50 flex w-full max-w-sm flex-col overflow-y-auto bg-white px-6 py-6 dark:bg-[#0e0e0e] lg:hidden"
          >
            {/* Red accent left edge */}
            <div className="absolute inset-y-0 left-0 w-[3px] bg-gradient-to-b from-transparent via-primary to-transparent opacity-60" aria-hidden="true" />

            {/* Header */}
            <div className="flex items-center justify-between">
              <BrandLogo size="sm" />
              <button
                type="button"
                aria-label="Close navigation menu"
                onClick={onClose}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/[0.08] text-charcoal/50 transition-all hover:border-primary/40 hover:text-primary dark:border-white/[0.10] dark:text-white/40"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Nav links */}
            <nav className="mt-10 flex flex-col" aria-label="Mobile primary navigation">
              {navigationLinks.map((item, i) => (
                <motion.div key={item.label} custom={i} variants={itemVariants} initial="closed" animate="open">
                  <Link
                    href={item.href}
                    className="flex items-center justify-between border-b border-black/[0.06] py-4 font-display text-[28px] font-bold text-charcoal dark:border-white/[0.06] dark:text-white"
                  >
                    {item.label}
                    <ChevronRight className="h-4 w-4 text-primary/60" />
                  </Link>

                  {item.children && (
                    <div className="grid grid-cols-2 gap-2 py-4">
                      {countriesServed.map((country) => (
                        <Link
                          key={country.slug}
                          href={country.href}
                          className="flex items-center gap-2.5 rounded-xl border border-black/[0.06] bg-black/[0.02] px-3 py-2.5 transition-colors hover:border-primary/30 dark:border-white/[0.06] dark:bg-white/[0.03]"
                        >
                          <div className="overflow-hidden rounded-md ring-1 ring-black/[0.08] dark:ring-white/[0.08]">
                            <CountryFlag country={country.name} className="h-5 w-8" />
                          </div>
                          <span className="font-body text-[12px] font-medium text-charcoal/80 dark:text-white/75">
                            {country.name}
                          </span>
                        </Link>
                      ))}
                    </div>
                  )}
                </motion.div>
              ))}
            </nav>

            {/* Actions */}
            <motion.div
              custom={navigationLinks.length}
              variants={itemVariants}
              initial="closed"
              animate="open"
              className="mt-8 flex items-center gap-3"
            >
              <ThemeToggle />
              <Button href="/jobs" size="md" icon={Plane} className="flex-1">
                Get Hired
              </Button>
            </motion.div>

            {/* WhatsApp */}
            <motion.a
              custom={navigationLinks.length + 1}
              variants={itemVariants}
              initial="closed"
              animate="open"
              href={companyInfo.whatsappUrl}
              className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3 font-body text-[13px] font-semibold text-white shadow-[0_4px_16px_rgba(37,211,102,0.35)] transition-all duration-300 hover:shadow-[0_6px_20px_rgba(37,211,102,0.45)]"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Us
            </motion.a>

            {/* Contact footer */}
            <div className="mt-auto border-t border-black/[0.06] pt-6 dark:border-white/[0.06]">
              <p className="mb-3 font-accent text-[10px] uppercase tracking-[0.15em] text-charcoal/35 dark:text-white/30">
                Contact Us
              </p>
              <a
                href="tel:+925537302555"
                className="flex items-center gap-2.5 py-2 font-body text-[13px] text-charcoal/70 dark:text-white/60"
              >
                <Phone className="h-3.5 w-3.5 text-primary" />
                +92 55 37 30 255
              </a>
              <a
                href="mailto:info@indigomanpower.com"
                className="flex items-center gap-2.5 py-2 font-body text-[13px] text-charcoal/70 dark:text-white/60"
              >
                <Mail className="h-3.5 w-3.5 text-primary" />
                info@indigomanpower.com
              </a>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
