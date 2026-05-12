import type { Metadata } from "next";
import { QatarFlag } from "@/components/recruit/CountryFlags";
import { CountryRecruitPage } from "@/components/recruit/CountryRecruitPage";

export const metadata: Metadata = {
  title: {
    absolute: "Hire from Pakistan for Qatar | IndiGo Manpower Promoters",
  },
  description:
    "Recruit verified Pakistani workers for Qatar through IndiGo Manpower Promoters. Construction, hospitality, engineering, healthcare, security and oil and gas hiring support.",
};

export default function QatarRecruitPage() {
  return (
    <CountryRecruitPage
      countryName="Qatar"
      flagSvg={<QatarFlag />}
      heroTagline="Qatar's world-stage ambitions need your talent. We make the connection."
      marketOverview="Qatar continues its unprecedented growth in construction, hospitality, and infrastructure. With a massive demand for both skilled and semi-skilled workers, Qatar offers some of the best salary packages in the Gulf. IndiGo Manpower Promoters maintains active employer relationships with leading Qatari contractors and hospitality groups."
      topIndustries={[
        "Construction",
        "Hospitality",
        "Engineering",
        "Healthcare",
        "Security",
        "Retail",
        "Oil & Gas",
      ]}
      whyHireFromPakistan="Pakistani professionals are trusted across Qatar for trade skill, service quality, and the ability to adapt quickly to demanding employer environments."
      quickFacts={{
        currency: "Qatari Riyal (QAR)",
        language: "Arabic",
        avgSalary: "QAR 900 - 5,000/month",
        visaTime: "4-6 weeks",
        popularRoles: "Welders, GYSM Fitters, Nurses, Hotel Staff, Engineers",
      }}
    />
  );
}
