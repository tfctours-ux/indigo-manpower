import type { LucideIcon } from "lucide-react";

export interface NavLink {
  label: string;
  href: string;
  children?: NavLink[];
}

export interface CompanyInfo {
  name: string;
  license: string;
  ceo: string;
  ceoPhone: string;
  uan: string;
  phone1: string;
  phone2: string;
  mobile: string;
  email: string;
  address: string;
  website: string;
  whatsappUrl: string;
}

export interface Country {
  name: string;
  slug: string;
  href: string;
  summary: string;
}

export interface CountryHeroImage {
  src: string;
  alt: string;
}

export interface JobCategory {
  title: string;
  roles: string[];
}

export type JobSkillType = "Skilled" | "Semi-Skilled" | "Unskilled";

export interface JobListing {
  id: string;
  title: string;
  country: string;
  category: string;
  type: JobSkillType;
  salary: string;
  processingTime: string;
  description: string;
}

export interface JobCategoryReference {
  title: string;
  roles: string[];
}

export interface RecruitmentStage {
  step: string;
  title: string;
}

export interface DocumentRequirement {
  title: string;
  description: string;
}

export interface Stat {
  value: number;
  suffix: string;
  label: string;
}

export interface Service {
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface ContactFormPayload {
  name: string;
  email: string;
  phone?: string;
  userType: "employer" | "jobseeker";
  country?: string;
  category?: string;
  message: string;
  consent: boolean;
}
