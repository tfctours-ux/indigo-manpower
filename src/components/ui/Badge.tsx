import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface BadgeProps {
  children: ReactNode;
  className?: string;
  variant?: "red" | "gray" | "outline";
}

const variants = {
  red: "border-primary/20 bg-primary/10 text-primary dark:bg-primary/15",
  gray: "border-black/5 bg-white/75 text-warm-gray dark:border-white/10 dark:bg-white/5 dark:text-white/70",
  outline: "border-primary bg-transparent text-primary",
};

export function Badge({ children, className, variant = "red" }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-3 py-1 font-bebas text-sm uppercase tracking-widest",
        variants[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
