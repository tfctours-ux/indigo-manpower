"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { CountryMegaMenu } from "@/components/layout/CountryMegaMenu";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { navigationLinks, companyInfo } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setMegaOpen(false);
  }, [pathname]);

  const isActive = (href: string, hasChildren = false) => {
    if (href === "/") return pathname === "/";
    return hasChildren ? pathname.startsWith("/recruit") : pathname === href;
  };

  return (
    <>
      {/* ── Announcement bar ── */}
      <div className="hidden lg:block bg-[#080808] border-b border-white/[0.05]">
        <div className="mx-auto flex h-8 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
            </span>
            <span className="font-accent text-[10px] tracking-[0.18em] uppercase text-white/35">
              Licensed Overseas Recruitment — {companyInfo.license}
            </span>
          </div>
          <div className="flex items-center gap-5 divide-x divide-white/[0.08]">
            <a
              href={`tel:${companyInfo.phone1}`}
              className="inline-flex items-center gap-1.5 font-body text-[11px] text-white/35 transition-colors hover:text-white/60 pr-5"
            >
              <Phone className="h-3 w-3" />
              {companyInfo.phone1}
            </a>
            <a
              href={companyInfo.whatsappUrl}
              className="inline-flex items-center gap-1.5 font-body text-[11px] text-white/35 transition-colors hover:text-[#25D366] pl-5"
            >
              <svg className="h-3 w-3" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* ── Main header ── */}
      <header
        className={cn(
          "sticky inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled
            ? "border-b border-black/[0.07] bg-white/96 shadow-[0_4px_24px_rgba(0,0,0,0.07)] backdrop-blur-xl dark:border-white/[0.07] dark:bg-[#0a0a0a]/95 dark:shadow-[0_4px_24px_rgba(0,0,0,0.5)]"
            : "border-b border-black/[0.05] bg-white dark:border-white/[0.05] dark:bg-[#0a0a0a]",
        )}
      >
        {/* Top accent line */}
        <div
          className="absolute inset-x-0 top-0 h-[2px] transition-opacity duration-500"
          style={{
            background: "linear-gradient(90deg, transparent 0%, #C8102E 20%, #e8c97e 50%, #C8102E 80%, transparent 100%)",
            opacity: scrolled ? 1 : 0.5,
          }}
        />

        <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <BrandLogo size={scrolled ? "sm" : "md"} />

          {/* Desktop nav */}
          <nav className="hidden items-center lg:flex" aria-label="Primary navigation">
            {navigationLinks.map((item) => (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => item.children && setMegaOpen(true)}
                onMouseLeave={() => item.children && setMegaOpen(false)}
              >
                <Link
                  href={item.href}
                  aria-haspopup={item.children ? "menu" : undefined}
                  aria-expanded={item.children ? megaOpen : undefined}
                  onFocus={() => item.children && setMegaOpen(true)}
                  className={cn(
                    "group relative inline-flex min-h-11 items-center gap-1.5 px-4 py-2",
                    "font-body text-[13px] font-semibold tracking-wide",
                    "transition-colors duration-200",
                    isActive(item.href, Boolean(item.children))
                      ? "text-primary"
                      : "text-charcoal/65 hover:text-charcoal dark:text-white/60 dark:hover:text-white",
                  )}
                >
                  {item.label}
                  {item.children && (
                    <ChevronDown className="h-3.5 w-3.5 opacity-50 transition-transform duration-300 group-hover:rotate-180" />
                  )}
                  {/* Underline */}
                  <span
                    className={cn(
                      "absolute bottom-1.5 left-4 right-4 h-px origin-left rounded-full bg-primary transition-transform duration-300 ease-out",
                      isActive(item.href, Boolean(item.children))
                        ? "scale-x-100"
                        : "scale-x-0 group-hover:scale-x-100",
                    )}
                  />
                </Link>
                {item.children && <CountryMegaMenu open={megaOpen} />}
              </div>
            ))}
          </nav>

          {/* Right actions */}
          <div className="hidden items-center gap-3 lg:flex">
            <ThemeToggle />
            <div className="h-5 w-px bg-black/[0.08] dark:bg-white/[0.08]" />
            <Link
              href="/jobs"
              className="group relative inline-flex h-[38px] items-center gap-2 overflow-hidden rounded-full px-5 font-body text-[13px] font-semibold text-white transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_4px_20px_rgba(200,16,46,0.45)] active:scale-[0.98]"
              style={{
                background: "linear-gradient(135deg, #9B0000 0%, #C8102E 55%, #E0253F 100%)",
                boxShadow: "0 2px 12px rgba(200,16,46,0.30)",
              }}
            >
              <span className="relative z-10">Get Hired</span>
              <svg className="relative z-10 h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" viewBox="0 0 14 14" fill="none">
                <path d="M1 7h12M8 2l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {/* Shine */}
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 group-hover:translate-x-full" aria-hidden="true" />
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/[0.08] bg-white text-charcoal transition-all hover:border-primary/40 hover:text-primary dark:border-white/[0.10] dark:bg-[#1a1a1a] dark:text-white lg:hidden"
          >
            {open ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
          </button>
        </div>

        <MobileMenu open={open} onClose={() => setOpen(false)} />
      </header>
    </>
  );
}