"use client";

import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  size?: "sm" | "md";
}

export function BrandLogo({ size = "md" }: BrandLogoProps) {
  const markSize = size === "sm" ? 38 : 44;

  return (
    <Link
      href="/"
      aria-label="IndiGo Manpower Promoters home"
      className="group inline-flex min-w-0 items-center gap-3 outline-none"
    >
      {/* Mark */}
      <div className="relative flex-shrink-0">
        {/* Ambient glow */}
        <div
          className="absolute inset-0 scale-125 rounded-full opacity-0 blur-lg transition-opacity duration-500 group-hover:opacity-50"
          style={{ background: "radial-gradient(circle, rgba(200,16,46,0.6) 0%, transparent 70%)" }}
          aria-hidden="true"
        />
        <Image
          src="/images/icon.png"
          alt="IndiGo Manpower Promoters"
          width={markSize}
          height={markSize}
          className={cn(
            "relative flex-shrink-0 object-contain transition-transform duration-500 group-hover:scale-[1.06]",
            size === "sm" ? "h-[38px] w-[38px]" : "h-11 w-11",
          )}
          priority
        />
      </div>

      {/* Wordmark */}
      <span className="flex min-w-0 flex-col leading-none">
        <span
          className={cn(
            "font-cormorant font-extrabold tracking-tight text-primary transition-colors duration-300 dark:text-white",
            size === "sm" ? "text-[1.5rem]" : "text-[1.7rem]",
          )}
        >
          indiGo
        </span>
        <span
          className={cn(
            "mt-0.5 font-body font-semibold uppercase tracking-[0.14em] text-charcoal/50 transition-colors duration-300 dark:text-white/45",
            size === "sm" ? "text-[8.5px]" : "text-[9.5px]",
          )}
        >
          Manpower Promoters
        </span>
      </span>
    </Link>
  );
}