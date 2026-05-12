import type { Metadata } from "next";
import { CoreServicesSection } from "@/components/services/CoreServicesSection";
import { DocumentRequirementsSection } from "@/components/services/DocumentRequirementsSection";
import { IndustriesSection } from "@/components/services/IndustriesSection";
import { PageHero } from "@/components/shared/PageHero";

export const metadata: Metadata = {
  title: {
    absolute: "Our Services | IndiGo Manpower Promoters — Overseas Recruitment Pakistan",
  },
  description:
    "From talent sourcing and medical testing to VISA processing and deployment, IndiGo Manpower Promoters delivers end-to-end overseas recruitment services for Gulf employers.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Capabilities"
        title="Complete Recruitment Solutions, From Search to Deployment"
        subtitle="We handle every stage of the overseas hiring process — so you don't have to."
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Our Services" },
        ]}
      />
      <CoreServicesSection />
      <IndustriesSection />
      <DocumentRequirementsSection />
    </>
  );
}
