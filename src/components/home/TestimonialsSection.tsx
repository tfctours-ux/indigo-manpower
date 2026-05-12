import { Star } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

const testimonials = [
  {
    quote:
      "IndiGo Manpower delivered a team of 40 skilled construction workers within three weeks. The documentation was flawless and every worker arrived fit and ready.",
    author: "Ahmed Al-Rashidi",
    role: "HR Director",
    company: "Gulf Construction Group, Saudi Arabia",
    rating: 5,
  },
  {
    quote:
      "We have been partnering with IndiGo Manpower for three years. Their pre-screening process saves us significant time and we rarely face any worker issues.",
    author: "Fatima Al-Ansari",
    role: "Recruitment Manager",
    company: "Doha Hospitality Holdings, Qatar",
    rating: 5,
  },
  {
    quote:
      "The professionalism of the IndiGo team is unmatched. They understood our specific requirements and matched candidates perfectly on the first submission.",
    author: "Khalid Al-Mansoori",
    role: "Operations Manager",
    company: "Emirates Facility Services, UAE",
    rating: 5,
  },
];

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="bg-offwhite py-20 dark:bg-[#111111] md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Client Testimonials"
          title="What Gulf Employers Say About Us"
          subtitle="Long-term partners trust IndiGo Manpower Promoters for disciplined recruitment, compliant documentation, and deployment-ready workers."
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <article
              key={testimonial.author}
              className="rounded-2xl border border-[--color-border] bg-white p-8 shadow-sm dark:bg-[#1C1C1C]"
            >
              <div className="flex gap-1 text-primary">
                {Array.from({ length: testimonial.rating }).map((_, index) => (
                  <Star
                    key={`${testimonial.author}-${index}`}
                    className="h-4 w-4"
                    fill="currentColor"
                    aria-hidden="true"
                  />
                ))}
              </div>
              <p className="-mb-4 mt-7 font-cormorant text-6xl leading-none text-primary/20">
                &quot;
              </p>
              <blockquote className="font-cormorant text-xl italic leading-relaxed text-charcoal dark:text-offwhite">
                {testimonial.quote}
              </blockquote>
              <div className="mt-7 border-t border-[--color-border] pt-5">
                <p className="font-dm-sans text-sm font-semibold text-charcoal dark:text-offwhite">
                  {testimonial.author}
                </p>
                <p className="mt-1 text-sm text-warm-gray dark:text-white/60">
                  {testimonial.role}
                </p>
                <p className="text-sm text-warm-gray dark:text-white/60">
                  {testimonial.company}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
