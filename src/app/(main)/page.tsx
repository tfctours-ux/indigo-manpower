import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { HeroSection } from "@/components/home/HeroSection";
import { SectionDivider } from "@/components/ui/SectionDivider";

/* ─── LAZY SECTIONS ──────────────────────────────────────────────────── */
// Each section is code-split for optimal LCP / TTI
const StatsSection = dynamic(
  () => import("@/components/home/StatsSection").then((m) => m.StatsSection),
  { ssr: true },
);
const ServicesPreview = dynamic(
  () => import("@/components/home/ServicesPreview").then((m) => m.ServicesPreview),
  { ssr: true },
);
const CountriesSection = dynamic(
  () => import("@/components/home/CountriesSection").then((m) => m.CountriesSection),
  { ssr: true },
);
const ProcessSection = dynamic(
  () => import("@/components/home/ProcessSection").then((m) => m.ProcessSection),
  { ssr: true },
);
const TestimonialsSection = dynamic(
  () => import("@/components/home/TestimonialsSection").then((m) => m.TestimonialsSection),
  { ssr: true },
);
const CTABanner = dynamic(
  () => import("@/components/home/CTABanner").then((m) => m.CTABanner),
  { ssr: true },
);

/* ─── PAGE META ──────────────────────────────────────────────────────── */
export const metadata: Metadata = {
  title: {
    absolute:
      "IndiGo Manpower Promoters | Overseas Recruitment Agency Pakistan",
  },
  description:
    "IndiGo Manpower Promoters is a POEPA-certified overseas recruitment agency in Gujranwala, Pakistan. We connect skilled professionals with top employers in Saudi Arabia, Qatar, UAE, Oman, and Bahrain.",
  keywords: [
    "overseas recruitment pakistan",
    "manpower agency gujranwala",
    "gulf jobs pakistan",
    "overseas employment promoter",
    "POEPA certified",
    "saudi arabia jobs pakistan",
  ],
  openGraph: {
    title:
      "IndiGo Manpower Promoters | Overseas Recruitment Agency Pakistan",
    description:
      "POEPA-certified overseas recruitment agency. Placing skilled professionals across the Gulf since 2009.",
    type: "website",
  },
};

/* ─── PAGE ───────────────────────────────────────────────────────────── */
export default function HomePage() {
  return (
    <>
      {/* ── Hero ─────────────────────────────────────── */}
      <HeroSection />

      <SectionDivider fromColor="#F6F3EE" toColor="#FFFFFF" />

      {/* ── Social proof numbers ─────────────────────── */}
      <StatsSection />

      <SectionDivider fromColor="#FFFFFF" toColor="#F6F3EE" flip />

      {/* ── What we do ───────────────────────────────── */}
      <ServicesPreview />

      <SectionDivider variant="wave" fromColor="#F6F3EE" toColor="#141414" />

      {/* ── Where we place ───────────────────────────── */}
      <CountriesSection />

      <SectionDivider fromColor="#141414" toColor="#F6F3EE" flip />

      {/* ── How it works ─────────────────────────────── */}
      <ProcessSection />

      {/* ── Social proof voices ──────────────────────── */}
      <TestimonialsSection />

      <SectionDivider fromColor="#F6F3EE" toColor="#C8102E" />

      {/* ── Final CTA ────────────────────────────────── */}
      <CTABanner />
    </>
  );
}