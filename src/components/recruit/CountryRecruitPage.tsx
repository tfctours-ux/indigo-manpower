import { CountryContactCTA } from "@/components/recruit/CountryContactCTA";
import { CountryHero } from "@/components/recruit/CountryHero";
import { CountryIndustries } from "@/components/recruit/CountryIndustries";
import { CountryMarketOverview } from "@/components/recruit/CountryMarketOverview";
import { CountryProcessSection } from "@/components/recruit/CountryProcessSection";
import { CountryQuickFacts } from "@/components/recruit/CountryQuickFacts";
import { CountryTrustSection } from "@/components/recruit/CountryTrustSection";
import type { CountryRecruitPageProps } from "@/components/recruit/types";

export function CountryRecruitPage({
  countryName,
  flagSvg,
  heroImage,
  heroTagline,
  marketOverview,
  topIndustries,
  whyHireFromPakistan,
  quickFacts,
}: CountryRecruitPageProps) {
  return (
    <>
      <CountryHero
        countryName={countryName}
        flagSvg={flagSvg}
        heroImage={heroImage}
        heroTagline={heroTagline}
      />
      <CountryMarketOverview
        countryName={countryName}
        marketOverview={marketOverview}
        quickFacts={quickFacts}
      />
      <CountryIndustries topIndustries={topIndustries} />
      <CountryQuickFacts quickFacts={quickFacts} />
      <CountryTrustSection whyHireFromPakistan={whyHireFromPakistan} />
      <CountryProcessSection />
      <CountryContactCTA />
    </>
  );
}
