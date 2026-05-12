import type { ReactNode } from "react";
import type { CountryHeroImage } from "@/types";

export interface QuickFacts {
  currency: string;
  language: string;
  avgSalary: string;
  visaTime: string;
  popularRoles: string;
}

export interface CountryRecruitPageProps {
  countryName: string;
  flagSvg?: ReactNode;
  heroImage?: CountryHeroImage;
  heroTagline: string;
  marketOverview: string;
  topIndustries: string[];
  whyHireFromPakistan: string;
  quickFacts: QuickFacts;
}
