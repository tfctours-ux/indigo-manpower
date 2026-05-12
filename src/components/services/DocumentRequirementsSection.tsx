import { AlertTriangle, FileCheck2 } from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

const documents = [
  {
    title: "Demand Letter",
    body: "Must be addressed to IndiGo Manpower Promoters (License OP & HRD / 5176 / SKT) and include number of workers, job categories, salary, duty hours, accommodation, overtime, transport, insurance, and residence permit details. Must be signed, sealed, and attested by the Chamber of Commerce and Ministry of Foreign Affairs.",
  },
  {
    title: "Power of Attorney",
    body: "A legal authorization confirming IndiGo Manpower Promoters as the employer's official representative for worker selection and deployment. Must be signed, sealed, and attested by Chamber of Commerce and Ministry of Foreign Affairs.",
  },
  {
    title: "Inter-Party Agreement",
    body: "A formal agreement between the employer and IndiGo Manpower Promoters governing the terms of the recruitment engagement.",
  },
  {
    title: "Employment Agreement",
    body: "A comprehensive agreement outlining the terms and conditions of manpower supply. Must be signed by both parties and attested by the Pakistan Embassy.",
  },
  {
    title: "Guarantee Letter",
    body: "A letter from the employer guaranteeing that workers will be employed only in the designated country and role. Must be attested by the Embassy of Pakistan.",
  },
];

export function DocumentRequirementsSection() {
  return (
    <section id="document-requirements" className="bg-white py-20 dark:bg-[#0a0a0a] md:py-32">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <ScrollReveal>
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-primary/70" />
            <p className="font-accent text-[11px] uppercase tracking-[0.22em] text-primary">
              Document Requirements
            </p>
          </div>
          <h2 className="mt-4 font-display text-[clamp(28px,4vw,48px)] font-bold leading-[1.06] text-charcoal dark:text-white">
            Employer documents required{" "}
            <em className="not-italic text-charcoal/35 dark:text-white/30">
              for overseas recruitment.
            </em>
          </h2>
        </ScrollReveal>

        {/* Document list */}
        <div className="mt-12 divide-y divide-black/[0.06] dark:divide-white/[0.06] border-y border-black/[0.06] dark:border-white/[0.06]">
          {documents.map((doc, index) => (
            <ScrollReveal key={doc.title} delay={index * 0.05}>
              <article className="group grid grid-cols-[auto_1fr] gap-6 py-7 transition-colors duration-300 md:grid-cols-[40px_1fr_2fr] md:items-start md:gap-10">

                {/* Index */}
                <span className="font-mono text-[11px] tracking-widest text-charcoal/20 dark:text-white/20 pt-1">
                  {String(index + 1).padStart(2, "0")}
                </span>

                {/* Title */}
                <h3 className="font-display text-[17px] font-bold text-charcoal dark:text-white">
                  {doc.title}
                </h3>

                {/* Body */}
                <p className="col-span-2 font-body text-[14px] leading-[1.8] text-warm-gray dark:text-white/45 md:col-span-1">
                  {doc.body}
                </p>
              </article>
            </ScrollReveal>
          ))}
        </div>

        {/* Alert */}
        <ScrollReveal delay={0.3}>
          <div className="mt-8 flex gap-4 rounded-2xl border border-primary/20 bg-primary/[0.04] p-6 dark:bg-primary/[0.08]">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <AlertTriangle className="h-4 w-4" aria-hidden="true" />
            </div>
            <div>
              <p className="font-accent text-[10px] uppercase tracking-[0.18em] text-primary">
                Important Note
              </p>
              <p className="mt-2 font-body text-[14px] leading-[1.75] text-charcoal/70 dark:text-white/55">
                All demand letters, power of attorney documents, and inter-party
                agreements must be endorsed by the Ministry of Foreign Affairs and
                Chamber of Commerce, and finally attested by the Pakistan Embassy
                in the country of employment.
              </p>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}