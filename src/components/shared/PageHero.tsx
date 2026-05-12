import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  imageUrl?: string;
  breadcrumb?: BreadcrumbItem[];
}

export function PageHero({
  eyebrow,
  title,
  subtitle,
  imageUrl,
  breadcrumb,
}: PageHeroProps) {
  return (
    <section id="page-hero" className="relative isolate overflow-hidden bg-offwhite py-24 text-charcoal dark:bg-[#111111] dark:text-offwhite md:py-32">
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(135deg,rgba(26,26,26,0.045)_1px,transparent_1px)] bg-[length:32px_32px] dark:bg-[linear-gradient(135deg,rgba(255,255,255,0.04)_1px,transparent_1px)]" />
      <div className="absolute -right-28 top-0 -z-10 h-72 w-[520px] rotate-[-16deg] bg-primary/14 blur-2xl" />
      <div className="absolute right-10 top-12 -z-10 h-40 w-40 rounded-full bg-primary/20 blur-3xl" />
      {imageUrl ? (
        <Image
          src={imageUrl}
          alt={title}
          fill
          priority
          sizes="100vw"
          className="-z-20 object-cover opacity-12 dark:opacity-10"
        />
      ) : null}
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          {breadcrumb ? (
            <nav
              aria-label="Breadcrumb"
              className="mb-8 flex flex-wrap items-center gap-2 text-sm text-warm-gray dark:text-white/75"
            >
              {breadcrumb.map((item, index) => (
                <span key={item.label} className="inline-flex items-center gap-2">
                  {item.href ? (
                    <Link href={item.href} className="transition-colors hover:text-primary">
                      {item.label}
                    </Link>
                  ) : (
                    <span className="text-primary">{item.label}</span>
                  )}
                  {index < breadcrumb.length - 1 ? (
                    <ChevronRight className="h-3.5 w-3.5" />
                  ) : null}
                </span>
              ))}
            </nav>
          ) : null}
          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-8 bg-primary" />
            <span className="label-caps text-primary">{eyebrow}</span>
          </div>
          <h1 className="font-display text-4xl font-semibold leading-[1.02] tracking-[-0.005em] md:text-6xl lg:text-7xl">
            {title}
          </h1>
          {subtitle ? (
            <p className="body-lead mt-6 max-w-2xl text-warm-gray dark:text-white/80">
              {subtitle}
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
