"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  ShieldCheck,
  UsersRound,
} from "lucide-react";
import { companyInfo, countriesServed, navigationLinks } from "@/lib/constants";

export function Footer() {
  const primaryLinks = navigationLinks.filter((item) => !item.children);
  const socialLinks = [
    { label: "LinkedIn", href: "https://www.linkedin.com", icon: UsersRound },
    { label: "Facebook", href: "https://www.facebook.com", icon: Send },
    { label: "WhatsApp", href: companyInfo.whatsappUrl, icon: MessageCircle },
  ];

  return (
    <footer className="relative overflow-hidden bg-[#080808] text-white">
      {/* Top accent line */}
      <div className="h-[2px] bg-gradient-to-r from-transparent via-primary to-transparent opacity-80" />

      {/* Ambient glow */}
      <div
        className="pointer-events-none absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full opacity-[0.06]"
        style={{ background: "radial-gradient(circle, #C8102E 0%, transparent 65%)" }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-20 right-0 h-[400px] w-[400px] rounded-full opacity-[0.04]"
        style={{ background: "radial-gradient(circle, #C8102E 0%, transparent 65%)" }}
        aria-hidden="true"
      />

      {/* Fine grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:48px_48px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* ── Main grid ── */}
        <div className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_0.6fr_0.6fr_1fr] lg:py-20 lg:gap-16">

          {/* Brand column */}
          <div>
            <Link href="/" aria-label="IndiGo Manpower Promoters home" className="inline-block">
              <Image
                src="/images/indigo-manpower-logo-light.png"
                alt="IndiGo Manpower Promoters"
                width={160}
                height={44}
                className="h-11 w-auto object-contain object-left"
              />
            </Link>

            <p className="mt-5 max-w-[260px] font-body text-[14px] leading-[1.75] text-white/45">
              Connecting Pakistan's talent with leading employers across the Gulf, through a fully licensed and compliant process.
            </p>

            {/* License badge */}
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.04] px-3.5 py-2">
              <ShieldCheck className="h-3.5 w-3.5 text-primary" />
              <span className="font-body text-[11px] font-medium text-white/50">
                {companyInfo.license}
              </span>
            </div>

            {/* Socials */}
            <div className="mt-6 flex gap-2.5">
              {socialLinks.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  aria-label={item.label}
                  className="group inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.08] text-white/35 transition-all duration-300 hover:border-primary/60 hover:bg-primary/10 hover:text-primary"
                >
                  <item.icon className="h-3.5 w-3.5" />
                </Link>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <p className="font-accent text-[10px] uppercase tracking-[0.2em] text-white/30">
              Navigation
            </p>
            <div className="mt-5 flex flex-col gap-1">
              {primaryLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group flex items-center gap-1.5 py-1.5 font-body text-[13px] font-medium text-white/50 transition-colors hover:text-white"
                >
                  <span className="h-px w-0 bg-primary transition-all duration-300 group-hover:w-3" />
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Countries */}
          <div>
            <p className="font-accent text-[10px] uppercase tracking-[0.2em] text-white/30">
              Countries
            </p>
            <div className="mt-5 flex flex-col gap-1">
              {countriesServed.map((country) => (
                <Link
                  key={country.href}
                  href={country.href}
                  className="group flex items-center gap-1.5 py-1.5 font-body text-[13px] font-medium text-white/50 transition-colors hover:text-white"
                >
                  <span className="h-px w-0 bg-primary transition-all duration-300 group-hover:w-3" />
                  {country.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <p className="font-accent text-[10px] uppercase tracking-[0.2em] text-white/30">
              Get In Touch
            </p>
            <div className="mt-5 flex flex-col gap-4">
              <a href={`tel:${companyInfo.phone1}`} className="group flex gap-3 text-white/45 transition-colors hover:text-white/80">
                <Phone className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-primary/70" />
                <span className="font-body text-[13px] leading-relaxed">
                  {companyInfo.phone1} / {companyInfo.phone2}
                </span>
              </a>
              <div className="flex gap-3 text-white/45">
                <Phone className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-primary/70" />
                <span className="font-body text-[13px]">UAN: {companyInfo.uan}</span>
              </div>
              <a href={`mailto:${companyInfo.email}`} className="group flex gap-3 text-white/45 transition-colors hover:text-white/80">
                <Mail className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-primary/70" />
                <span className="font-body text-[13px]">{companyInfo.email}</span>
              </a>
              <div className="flex gap-3 text-white/45">
                <MapPin className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-primary/70" />
                <span className="font-body text-[13px] leading-relaxed">{companyInfo.address}</span>
              </div>
            </div>

            {/* WhatsApp CTA */}
            <a
              href={companyInfo.whatsappUrl}
              className="group mt-6 inline-flex items-center gap-2 rounded-full border border-[#25D366]/30 bg-[#25D366]/10 px-4 py-2 font-body text-[12px] font-semibold text-[#25D366] transition-all duration-300 hover:bg-[#25D366] hover:text-white hover:border-[#25D366]"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              WhatsApp Us
              <ArrowUpRight className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>

        {/* ── Bottom bar ── */}
        <div className="flex flex-col gap-3 border-t border-white/[0.06] py-6 md:flex-row md:items-center md:justify-between">
          <span className="font-body text-[12px] text-white/25">
            &copy; {new Date().getFullYear()} {companyInfo.name}. All rights reserved.
          </span>
          <div className="flex gap-5">
            <Link href="/privacy-policy" className="font-body text-[12px] text-white/25 transition-colors hover:text-white/50">
              Privacy Policy
            </Link>
            <Link href="/terms" className="font-body text-[12px] text-white/25 transition-colors hover:text-white/50">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}