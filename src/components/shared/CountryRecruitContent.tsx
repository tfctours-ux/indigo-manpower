import { ArrowRight, FileCheck2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  countriesServed,
  documentImportantNote,
  documentRequirements,
  recruitmentStages,
} from "@/lib/constants";

interface CountryRecruitContentProps {
  countryName: string;
}

export function CountryRecruitContent({ countryName }: CountryRecruitContentProps) {
  const country = countriesServed.find((item) => item.name === countryName);

  return (
    <section id="recruit-content" className="bg-[--color-surface] py-20 dark:bg-[#111111] md:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
        <div>
          <SectionHeading
            eyebrow={`Recruit in ${countryName}`}
            title="A controlled hiring channel from Pakistan."
            subtitle={
              country?.summary ??
              "End-to-end overseas recruitment support for employer demand, candidate screening, and deployment."
            }
          />
          <Button href="/contact" className="mt-8" icon={ArrowRight}>
            Submit Requirement
          </Button>
        </div>
        <div className="grid gap-4">
          {recruitmentStages.map((stage) => (
            <div
              key={stage.step}
              className="flex gap-5 rounded-xl border border-[--color-border] bg-white p-5 shadow-md dark:bg-[#1C1C1C]"
            >
              <span className="font-bebas text-3xl text-primary">{stage.step}</span>
              <h2 className="text-2xl text-charcoal dark:text-offwhite">{stage.title}</h2>
            </div>
          ))}
        </div>
      </div>
      <div className="mx-auto mt-20 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-[--color-border] bg-offwhite p-8 dark:bg-[#0B0B0B]">
          <div className="flex items-start gap-4">
            <FileCheck2 className="mt-1 h-8 w-8 shrink-0 text-primary" />
            <div>
              <h2 className="text-3xl text-charcoal dark:text-offwhite">
                Employer documentation
              </h2>
              <p className="mt-3 text-warm-gray dark:text-white/70">
                {documentImportantNote}
              </p>
            </div>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {documentRequirements.map((document) => (
              <div
                key={document.title}
                className="rounded-xl border border-[--color-border] bg-white p-5 dark:bg-[#1C1C1C]"
              >
                <h3 className="text-2xl text-charcoal dark:text-offwhite">
                  {document.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-warm-gray dark:text-white/70">
                  {document.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
