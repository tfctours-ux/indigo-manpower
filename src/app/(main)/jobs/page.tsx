import type { Metadata } from "next";
import { JobCategoriesReference } from "@/components/jobs/JobCategoriesReference";
import { JobExplorer } from "@/components/jobs/JobExplorer";
import { JobsCTA } from "@/components/jobs/JobsCTA";
import { PageHero } from "@/components/shared/PageHero";

export const metadata: Metadata = {
  title: {
    absolute: "Overseas Jobs in Gulf | IndiGo Manpower Promoters Pakistan",
  },
  description:
    "Find verified overseas jobs in Saudi Arabia, Qatar, UAE, Oman, and Bahrain through IndiGo Manpower Promoters. All positions are legally processed and POEPA-certified.",
};

export default function JobsPage() {
  return (
    <>
      <PageHero
        eyebrow="Current Openings"
        title="Overseas Jobs for Pakistani Professionals"
        subtitle="Browse active openings across the Gulf region. All roles are verified, legal, and processed through government-approved channels."
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Jobs" },
        ]}
      />
      <JobExplorer />
      <JobCategoriesReference />
      <JobsCTA />
    </>
  );
}
