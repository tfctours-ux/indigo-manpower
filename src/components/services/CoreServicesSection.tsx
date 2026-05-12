import {
  ClipboardList,
  FileText,
  Fingerprint,
  Headphones,
  Plane,
  Search,
  Stamp,
  Stethoscope,
} from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

const services = [
  {
    icon: Search,
    title: "Talent Sourcing & Screening",
    body: "We maintain a live database of over 10,000 pre-verified candidates across all major industries. Upon receiving your demand letter, our sourcing team identifies candidates matching your exact requirements within 24 hours.",
  },
  {
    icon: FileText,
    title: "Legal Documentation Management",
    body: "Our documentation team manages the complete legal paper trail: Demand Letters, Power of Attorney, Inter-Party Agreements, Employment Agreements, and Guarantee Letters — all attested by the relevant embassies.",
  },
  {
    icon: Stethoscope,
    title: "Medical Testing & Certification",
    body: "All candidates undergo government-approved medical examinations at certified health centers. We only forward medically fit candidates for further processing.",
  },
  {
    icon: ClipboardList,
    title: "Skills Testing & Interviews",
    body: "We conduct trade tests, technical assessments, and structured interviews aligned to your job requirements. Employers may attend in person or join via video link.",
  },
  {
    icon: Fingerprint,
    title: "Biometric & NADRA Verification",
    body: "Fingerprint scanning, NADRA verification, and criminal record checks are conducted for every candidate — ensuring full legal compliance before any visa application.",
  },
  {
    icon: Stamp,
    title: "VISA Endorsement & Processing",
    body: "Our team manages the full VISA endorsement process through the Protector of Emigrants office, liaising directly with embassies for timely and successful visa stamping.",
  },
  {
    icon: Plane,
    title: "Travel Coordination & Ticketing",
    body: "Once visas are stamped, we coordinate flight bookings, departure briefings, and travel documentation — ensuring smooth and dignified departure for every worker.",
  },
  {
    icon: Headphones,
    title: "Post-Deployment Follow-Up",
    body: "Our relationship with clients and workers does not end at deployment. We remain a point of contact for issues, renewals, or additional hiring needs throughout the contract.",
  },
];

export function CoreServicesSection() {
  return (
    <section id="core-services" className="bg-offwhite py-20 dark:bg-[#0e0e0e] md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <ScrollReveal>
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-primary/70" />
                <p className="font-accent text-[11px] uppercase tracking-[0.22em] text-primary">
                  Core Services
                </p>
              </div>
              <h2 className="mt-4 font-display text-[clamp(30px,4.5vw,52px)] font-bold leading-[1.06] text-charcoal dark:text-white">
                Every stage of overseas recruitment,{" "}
                <em className="not-italic text-charcoal/35 dark:text-white/30">
                  handled with control.
                </em>
              </h2>
            </div>
            {/* Step count pill */}
            <div className="flex items-center gap-2 rounded-full border border-black/[0.07] bg-white px-4 py-2 dark:border-white/[0.07] dark:bg-white/[0.04]">
              <span className="font-display text-[22px] font-bold leading-none text-primary">08</span>
              <span className="font-accent text-[10px] uppercase tracking-[0.16em] text-charcoal/40 dark:text-white/35">Stages</span>
            </div>
          </div>
        </ScrollReveal>

        {/* Services list */}
        <div className="mt-14 divide-y divide-black/[0.06] dark:divide-white/[0.06]">
          {services.map((service, index) => (
            <ScrollReveal key={service.title} delay={index * 0.04}>
              <article className="group grid grid-cols-[auto_1fr] items-start gap-6 py-8 transition-all duration-300 md:grid-cols-[48px_1fr_1.8fr] md:items-center md:gap-10 md:py-9">

                {/* Number */}
                <span className="font-mono text-[12px] tracking-widest text-charcoal/20 dark:text-white/20 pt-1 md:pt-0">
                  {String(index + 1).padStart(2, "0")}
                </span>

                {/* Icon + title block */}
                <div className="flex items-center gap-4 md:block">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/[0.07] text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-white dark:bg-primary/[0.12]">
                    <service.icon className="h-4.5 w-4.5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-[18px] font-bold leading-snug text-charcoal dark:text-white md:mt-3 md:text-[20px]">
                    {service.title}
                  </h3>
                </div>

                {/* Body — hidden on mobile in the grid slot, shown below */}
                <p className="col-span-2 font-body text-[14px] leading-[1.8] text-warm-gray dark:text-white/45 md:col-span-1">
                  {service.body}
                </p>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}