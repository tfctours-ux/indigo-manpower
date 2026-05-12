import type { Metadata } from "next";
import { CountryRecruitPage } from "@/components/recruit/CountryRecruitPage";

export const metadata: Metadata = {
  title: {
    absolute: "Hire from Pakistan for Oman | IndiGo Manpower Promoters",
  },
  description:
    "Recruit verified Pakistani workers for Oman through IndiGo Manpower Promoters. Oil and gas, engineering, construction, security, retail, and agriculture staffing.",
};

export default function OmanRecruitPage() {
  return (
    <CountryRecruitPage
      countryName="Oman"
      heroImage={{
        src: "/images/oman.webp",
        alt: "Sultan Qaboos Grand Mosque in Oman",
      }}
      heroTagline="Oman's steady growth - built on trusted Pakistani partnerships."
      marketOverview="Oman has a long and trusted history of employing Pakistani workers, particularly in oil & gas, engineering, and construction. With government-backed development projects ongoing across Muscat, Salalah, and Duqm, demand for skilled professionals continues to grow. We have established employer networks across all major Omani cities."
      topIndustries={[
        "Oil & Gas",
        "Engineering",
        "Construction",
        "Security",
        "Retail",
        "Agriculture",
      ]}
      whyHireFromPakistan="Pakistani workers have a proven record in Oman across technical trades, engineering support, driving, and site operations."
      quickFacts={{
        currency: "Omani Rial (OMR)",
        language: "Arabic",
        avgSalary: "OMR 120 - 500/month",
        visaTime: "4-7 weeks",
        popularRoles: "Pipe Fitters, Welders, Electricians, Security Guards, Drivers",
      }}
    />
  );
}
