import type { Metadata } from "next";
import { CountryRecruitPage } from "@/components/recruit/CountryRecruitPage";

export const metadata: Metadata = {
  title: {
    absolute: "Hire from Pakistan for Bahrain | IndiGo Manpower Promoters",
  },
  description:
    "Recruit Pakistani workers for Bahrain through IndiGo Manpower Promoters. Banking, hospitality, healthcare, retail, construction, and security placements.",
};

export default function BahrainRecruitPage() {
  return (
    <CountryRecruitPage
      countryName="Bahrain"
      heroImage={{
        src: "/images/bahrain.webp",
        alt: "Bahrain skyline with national flag",
      }}
      heroTagline="Bahrain's booming economy - staffed by Pakistan's finest professionals."
      marketOverview="Bahrain's liberalized economy and straightforward visa processes make it one of the most accessible Gulf markets. Strong demand exists across financial services, hospitality, healthcare, and construction. IndiGo Manpower Promoters processes Bahrain placements efficiently, with an average VISA turnaround of 3-5 weeks."
      topIndustries={[
        "Banking & Finance",
        "Hospitality",
        "Healthcare",
        "Retail",
        "Construction",
        "Security",
      ]}
      whyHireFromPakistan="Pakistan offers Bahrain employers an accessible pool of office, service, security, and healthcare candidates with strong cultural alignment."
      quickFacts={{
        currency: "Bahraini Dinar (BHD)",
        language: "Arabic",
        avgSalary: "BHD 150 - 600/month",
        visaTime: "3-5 weeks",
        popularRoles: "Accountants, Hotel Staff, Security Guards, Nurses, Office Admin",
      }}
    />
  );
}
