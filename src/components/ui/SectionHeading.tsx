"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
  className?: string;
  titleClassName?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  centered = false,
  className,
  titleClassName,
}: SectionHeadingProps) {
  return (
    <motion.div
      className={cn("max-w-3xl", centered && "mx-auto text-center", className)}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className={cn("mb-4 flex items-center gap-3", centered && "justify-center")}>
        <span className="h-px w-8 bg-primary" />
        <span className="label-caps text-primary">{eyebrow}</span>
      </div>
      <h2 className={cn("text-charcoal dark:text-offwhite", titleClassName)}>
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-5 max-w-xl font-dm-sans text-[1.0625rem] leading-[1.75] text-warm-gray dark:text-white/75">
          {subtitle}
        </p>
      ) : null}
    </motion.div>
  );
}
