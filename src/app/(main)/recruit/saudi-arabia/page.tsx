import type { Metadata } from "next";
import { CountryRecruitPage } from "@/components/recruit/CountryRecruitPage";

export const metadata: Metadata = {
  title: {
    absolute: "Hire from Pakistan for Saudi Arabia | IndiGo Manpower Promoters",
  },
  description:
    "Recruit verified Pakistani workers for Saudi Arabia through IndiGo Manpower Promoters. Construction, healthcare, engineering, hospitality and more. License OP & HRD / 5176 / SKT.",
};

export default function SaudiArabiaRecruitPage() {
  return (
    <CountryRecruitPage
      countryName="Saudi Arabia"
      heroImage={{
        src: "/images/saudi-arabia.webp",
        alt: "Saudi Arabia map with national flag marker",
      }}
      heroTagline="Saudi Arabia's Vision 2030 demands world-class talent. We deliver it from Pakistan."
      marketOverview="Saudi Arabia remains the largest employer of Pakistani professionals in the Gulf, with Vision 2030 driving massive investment in infrastructure, hospitality, healthcare, and technology. IndiGo Manpower Promoters has established direct employer relationships across Riyadh, Jeddah, Dammam, and NEOM - enabling fast, compliant, and scalable hiring."
      topIndustries={[
        "Construction & Infrastructure",
        "Oil & Gas",
        "Hospitality",
        "Healthcare",
        "Engineering",
        "Security",
        "Retail",
      ]}
      whyHireFromPakistan="Pakistan's workforce brings technical ability, discipline, and Gulf-market familiarity to Saudi employers seeking reliable manpower at scale."
      quickFacts={{
        currency: "Saudi Riyal (SAR)",
        language: "Arabic",
        avgSalary: "SAR 1,000 - 4,500/month",
        visaTime: "4-8 weeks",
        popularRoles: "Engineers, Laborers, Medical Staff, Security Guards",
      }}
    />
  );
}
