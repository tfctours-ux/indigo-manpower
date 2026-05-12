import type { Metadata } from "next";
import Link from "next/link";
import { Building2, Clock, ExternalLink, Mail, MapPin, Phone, User } from "lucide-react";
import { ContactForm } from "@/components/shared/ContactForm";
import { PageHero } from "@/components/shared/PageHero";
import { companyInfo } from "@/lib/constants";

export const metadata: Metadata = {
  title: {
    absolute: "Contact Us | IndiGo Manpower Promoters — Gujranwala",
  },
  description:
    "Contact IndiGo Manpower Promoters in Gujranwala. Call +92 55 37 30 255, email info@indigomanpower.com, or fill the form. We respond within 24 hours.",
};

const contactCards = [
  {
    icon: MapPin,
    title: "Visit Our Office",
    lines: [companyInfo.address],
  },
  {
    icon: Phone,
    title: "Call Us",
    lines: [
      companyInfo.phone1,
      companyInfo.phone2,
      companyInfo.mobile,
      `UAN: ${companyInfo.uan}`,
    ],
  },
  {
    icon: Mail,
    title: "Email Us",
    lines: [companyInfo.email],
  },
  {
    icon: User,
    title: "Chief Executive",
    lines: [companyInfo.ceo, companyInfo.ceoPhone],
  },
  {
    icon: Clock,
    title: "Office Hours",
    lines: ["Monday - Saturday: 9:00 AM - 6:00 PM", "Sunday: Closed"],
  },
  {
    icon: Building2,
    title: "License",
    lines: [companyInfo.license, "POEPA Member"],
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Get In Touch"
        title="Start a Conversation With Our Recruitment Team"
        subtitle="Whether you are an employer looking to hire or a professional seeking overseas work — we are ready to help."
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Contact Us" },
        ]}
      />
      <section id="contact-details" className="bg-[--color-surface] py-20 dark:bg-[#111111] md:py-32">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.86fr_1.14fr] lg:px-8">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
            {contactCards.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="rounded-2xl border border-[--color-border] bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md dark:bg-[#1C1C1C]"
                >
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-primary/8 text-primary">
                    <Icon className="h-7 w-7" aria-hidden="true" />
                  </div>
                  <h2 className="mt-4 font-dm-sans text-lg font-semibold text-charcoal dark:text-offwhite">
                    {card.title}
                  </h2>
                  <div className="mt-3 space-y-1 text-sm leading-relaxed text-warm-gray dark:text-white/70">
                    {card.lines.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
          <ContactForm />
        </div>
      </section>
      <section id="office-location" className="bg-offwhite pb-20 dark:bg-[#111111] md:pb-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative isolate flex min-h-[360px] items-center justify-center overflow-hidden rounded-[2rem] border border-[--color-border] bg-white shadow-md dark:bg-[#1C1C1C]">
            <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(200,16,46,0.08)_1px,transparent_1px),linear-gradient(rgba(200,16,46,0.08)_1px,transparent_1px)] bg-[length:32px_32px]" />
            <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,rgba(200,16,46,0.13),transparent_55%)]" />
            <div className="max-w-xl px-6 text-center">
              <MapPin className="mx-auto h-14 w-14 text-primary" aria-hidden="true" />
              <h2 className="mt-5 text-4xl leading-tight text-charcoal dark:text-offwhite md:text-5xl">
                Office #37, Jinnah Stadium, Gujranwala
              </h2>
              <Link
                href="https://maps.google.com/?q=Jinnah+Stadium+Gujranwala"
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 font-dm-sans text-sm font-semibold text-white shadow-red transition-all duration-300 hover:scale-[1.02] hover:bg-crimson"
              >
                Open in Google Maps
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
