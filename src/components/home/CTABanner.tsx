import { ArrowRight, Download } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function CTABanner() {
  return (
    <section id="cta" className="noise-texture relative overflow-hidden bg-gradient-to-br from-[#A50D24] via-primary to-[#D91535] py-20 text-white md:py-28">
      <div className="absolute inset-0 line-grid opacity-20" />
      <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
      <div className="absolute -bottom-20 -left-20 h-48 w-48 rounded-full bg-white/8 blur-3xl" />
      <div className="relative mx-auto flex max-w-7xl flex-col gap-8 px-4 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div className="max-w-3xl">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex -space-x-2">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="h-8 w-8 rounded-full border-2 border-primary bg-white/20"
                />
              ))}
            </div>
            <p className="text-sm text-white/85">
              Trusted by 200+ employers across the Gulf
            </p>
          </div>
          <h2 className="font-cormorant text-4xl font-semibold leading-tight tracking-[-0.005em] md:text-5xl lg:text-[3.5rem]">
            Ready to Hire the Best{" "}
            <em className="font-cormorant italic">Pakistani</em> Talent?
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/82">
            Tell us your requirements and we&apos;ll deliver pre-screened candidates
            within 72 hours.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row md:flex-col lg:flex-row">
          <Button
            href="/contact"
            icon={ArrowRight}
            className="bg-white text-charcoal shadow-none hover:bg-offwhite"
          >
            Contact Us Now
          </Button>
          <Button
            href="/company-profile.pdf"
            variant="outline"
            icon={Download}
            className="border-white text-white hover:bg-white hover:text-charcoal"
          >
            Download Company Profile
          </Button>
        </div>
      </div>
    </section>
  );
}
