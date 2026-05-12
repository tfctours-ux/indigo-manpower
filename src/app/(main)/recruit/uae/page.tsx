import type { Metadata } from "next";
import { CountryRecruitPage } from "@/components/recruit/CountryRecruitPage";

export const metadata: Metadata = {
  title: {
    absolute: "Hire from Pakistan for UAE | IndiGo Manpower Promoters",
  },
  description:
    "Recruit verified Pakistani workers for the UAE through IndiGo Manpower Promoters. Hospitality, construction, retail, finance, healthcare, security, and IT staffing.",
};

export default function UAERecruitPage() {
  return (
    <CountryRecruitPage
      countryName="UAE"
      heroImage={{
        src: "/images/uae.webp",
        alt: "Museum of the Future and Dubai skyline in the UAE",
      }}
      heroTagline="The UAE never stops building. Neither do we."
      marketOverview="The UAE - led by Dubai and Abu Dhabi - is Pakistan's most dynamic overseas employment market. From luxury hospitality and retail to construction megaprojects and financial services, demand for Pakistani professionals spans every sector. IndiGo Manpower Promoters has dedicated UAE placement specialists with employer relationships in Dubai, Abu Dhabi, Sharjah, and beyond."
      topIndustries={[
        "Hospitality",
        "Construction",
        "Retail",
        "Finance",
        "Healthcare",
        "Security",
        "IT & Telecom",
      ]}
      whyHireFromPakistan="Pakistani candidates bring UAE employers a strong blend of hospitality, retail, construction, finance, and technical capability."
      quickFacts={{
        currency: "UAE Dirham (AED)",
        language: "Arabic / English",
        avgSalary: "AED 800 - 6,000/month",
        visaTime: "3-6 weeks",
        popularRoles: "Hotel Staff, Engineers, Accountants, Security Guards, Drivers, Salesmen",
      }}
    />
  );
}
