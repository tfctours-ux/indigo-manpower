"use client";

import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";
import { fadeIn, fadeUp, slideInLeft, slideInRight } from "@/lib/animations";

interface ScrollRevealProps {
  children: ReactNode;
  delay?: number;
  direction?: "up" | "left" | "right" | "fade";
  className?: string;
}

const variants: Record<NonNullable<ScrollRevealProps["direction"]>, Variants> = {
  up: fadeUp,
  left: slideInLeft,
  right: slideInRight,
  fade: fadeIn,
};

export function ScrollReveal({
  children,
  delay = 0,
  direction = "up",
  className,
}: ScrollRevealProps) {
  return (
    <motion.div
      className={className}
      variants={variants[direction]}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </motion.div>
  );
}
