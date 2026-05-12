import { ScrollReveal } from "@/components/ui/ScrollReveal";

const industries = [
  { name: "Hotel & Restaurant", count: "120+" },
  { name: "Medical & Healthcare", count: "80+" },
  { name: "Building & Construction", count: "300+" },
  { name: "Engineering", count: "150+" },
  { name: "Office & Administration", count: "90+" },
  { name: "Agriculture", count: "60+" },
  { name: "Security", count: "75+" },
  { name: "Supermarket & Retail", count: "110+" },
  { name: "FMCG", count: "95+" },
  { name: "IT & Telecom", count: "45+" },
  { name: "Education", count: "30+" },
  { name: "Banking & Finance", count: "25+" },
];

export function IndustriesSection() {
  return (
    <section id="industries" className="relative overflow-hidden bg-[#080808] py-20 text-white md:py-28">
      {/* Grid texture */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.022)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.022)_1px,transparent_1px)] bg-[size:48px_48px]" />

      {/* Top accent */}
      <div
        className="absolute inset-x-0 top-0 h-[2px]"
        style={{ background: "linear-gradient(90deg, transparent, #C8102E 30%, #e8c97e 50%, #C8102E 70%, transparent)" }}
        aria-hidden="true"
      />

      {/* Ambient glow */}
      <div className="pointer-events-none absolute right-0 top-0 h-[500px] w-[500px] rounded-full bg-primary/[0.06] blur-[100px]" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <ScrollReveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-primary/60" />
                <p className="font-accent text-[11px] uppercase tracking-[0.22em] text-primary">
                  Industries We Serve
                </p>
              </div>
              <h2 className="mt-4 font-display text-[clamp(28px,4vw,48px)] font-bold leading-[1.06] text-white">
                Specialist hiring across{" "}
                <em className="not-italic text-white/30">every major sector.</em>
              </h2>
            </div>
            <div className="flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.04] px-5 py-2.5">
              <span className="font-display text-[28px] font-bold leading-none text-primary">12</span>
              <span className="font-accent text-[10px] uppercase tracking-[0.16em] text-white/30">Sectors</span>
            </div>
          </div>
        </ScrollReveal>

        {/* Industry grid */}
        <div className="mt-12 grid divide-y divide-white/[0.05] border-y border-white/[0.05] sm:grid-cols-2 sm:divide-y-0 sm:divide-x lg:grid-cols-3 xl:grid-cols-4">
          {industries.map((industry, index) => (
            <ScrollReveal key={industry.name} delay={index * 0.04}>
              <div className="group relative flex items-center justify-between px-6 py-5 transition-colors duration-300 hover:bg-white/[0.03]">
                {/* Left: index + name */}
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[10px] tracking-widest text-white/15">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="font-body text-[14px] font-medium text-white/60 transition-colors duration-300 group-hover:text-white">
                    {industry.name}
                  </span>
                </div>

                {/* Right: placement count */}
                <span className="font-display text-[13px] font-bold text-primary/70 transition-colors duration-300 group-hover:text-primary">
                  {industry.count}
                </span>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Footer note */}
        <ScrollReveal delay={0.3}>
          <p className="mt-8 font-body text-[12px] text-white/20">
            Placement counts are approximate and updated quarterly across all five Gulf nations.
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}