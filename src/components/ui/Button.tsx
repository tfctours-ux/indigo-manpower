import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "outline" | "ghost" | "secondary";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonBaseProps {
  children: ReactNode;
  className?: string;
  icon?: LucideIcon;
  variant?: ButtonVariant;
  size?: ButtonSize;
}

interface LinkButtonProps extends ButtonBaseProps {
  href: string;
}

interface ActionButtonProps
  extends ButtonBaseProps,
    Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children" | "className"> {
  href?: never;
}

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-primary text-white shadow-red hover:bg-crimson dark:bg-primary dark:hover:bg-crimson",
  outline:
    "border border-primary bg-transparent text-primary hover:bg-primary hover:text-white dark:border-white/20 dark:text-white",
  secondary:
    "border border-primary bg-transparent text-primary hover:bg-primary hover:text-white dark:border-white/20 dark:text-white",
  ghost:
    "text-charcoal hover:bg-primary/10 hover:text-primary dark:text-offwhite dark:hover:bg-primary/15",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-11 px-4 text-sm",
  md: "h-12 px-5 text-sm",
  lg: "h-14 px-7 text-base",
};

export function Button(props: LinkButtonProps | ActionButtonProps) {
  const {
    children,
    className,
    icon: Icon,
    variant = "primary",
    size = "md",
    ...rest
  } = props;

  const isPrimary = variant === "primary";
  const buttonClassName = cn(
    "group inline-flex items-center justify-center gap-2 rounded-full font-dm-sans font-medium transition-all duration-300 ease-in-out hover:scale-[1.02] active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-60 dark:focus-visible:ring-offset-[#111111]",
    isPrimary && "relative overflow-hidden",
    variants[variant],
    sizes[size],
    className,
  );

  const content = (
    <>
      {isPrimary ? (
        <span
          className="absolute inset-0 -skew-x-12 translate-x-[-120%] bg-white/20 transition-transform duration-500 group-hover:translate-x-[120%]"
          aria-hidden="true"
        />
      ) : null}
      <span className="relative z-10">{children}</span>
      {Icon ? <Icon className="relative z-10 h-4 w-4" aria-hidden="true" /> : null}
    </>
  );

  if ("href" in props && props.href) {
    return (
      <Link href={props.href} className={buttonClassName}>
        {content}
      </Link>
    );
  }

  return (
    <button {...rest} className={buttonClassName}>
      {content}
    </button>
  );
}
