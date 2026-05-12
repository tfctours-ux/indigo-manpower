interface SectionDividerProps {
  variant?: "wave" | "angle" | "straight";
  fromColor?: string;
  toColor?: string;
  flip?: boolean;
}

export function SectionDivider({
  variant = "angle",
  fromColor = "#F8F5F0",
  toColor = "#FFFFFF",
  flip = false,
}: SectionDividerProps) {
  if (variant === "angle") {
    return (
      <div
        className="relative h-16 overflow-hidden"
        style={{ backgroundColor: toColor }}
        aria-hidden="true"
      >
        <div
          className="absolute inset-0"
          style={{
            backgroundColor: fromColor,
            clipPath: flip
              ? "polygon(0 100%, 100% 0, 100% 100%)"
              : "polygon(0 0, 100% 0, 0 100%)",
          }}
        />
      </div>
    );
  }

  if (variant === "straight") {
    return (
      <div
        className="h-px w-full"
        style={{ backgroundColor: "var(--color-border)" }}
        aria-hidden="true"
      />
    );
  }

  return (
    <div className="overflow-hidden" style={{ backgroundColor: toColor }} aria-hidden="true">
      <svg
        viewBox="0 0 1440 60"
        className="block w-full"
        style={{ fill: fromColor }}
        preserveAspectRatio="none"
      >
        <path d="M0,30 C360,60 1080,0 1440,30 L1440,0 L0,0 Z" />
      </svg>
    </div>
  );
}
