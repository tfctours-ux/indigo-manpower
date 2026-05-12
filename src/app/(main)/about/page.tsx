import type { Metadata } from "next";
import { AboutIntro } from "@/components/about/AboutIntro";
import { AboutStatsSection } from "@/components/about/AboutStatsSection";
import { LeadershipSection } from "@/components/about/LeadershipSection";
import { ValuesSection } from "@/components/about/ValuesSection";
import { WhyChooseUsSection } from "@/components/about/WhyChooseUsSection";
import { PageHero } from "@/components/shared/PageHero";

export const metadata: Metadata = {
  title: {
    absolute: "About Us | IndiGo Manpower Promoters — Gujranwala, Pakistan",
  },
  description:
    "Learn about IndiGo Manpower Promoters, a POEPA-certified overseas recruitment agency in Gujranwala with 15+ years of experience placing Pakistani talent in the Gulf.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Who We Are"
        title="Pakistan's Most Trusted Overseas Recruitment Partner"
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "About Us" },
        ]}
      />
      <AboutIntro />
      <ValuesSection />
      <LeadershipSection />
      <WhyChooseUsSection />
      <AboutStatsSection />
    </>
  );
}
