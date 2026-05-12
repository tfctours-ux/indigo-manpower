interface WaveDividerProps {
  flip?: boolean;
  color?: string;
}

export function WaveDivider({ flip = false, color = "var(--color-surface)" }: WaveDividerProps) {
  return (
    <div
      aria-hidden="true"
      className={flip ? "pointer-events-none -scale-y-100 overflow-hidden" : "pointer-events-none overflow-hidden"}
    >
      <svg
        viewBox="0 0 1440 96"
        preserveAspectRatio="none"
        className="block h-16 w-full md:h-24"
        role="presentation"
      >
        <path
          d="M0 58L80 50.7C160 43 320 29 480 33.3C640 38 800 62 960 66.7C1120 72 1280 58 1360 50.7L1440 43V96H0V58Z"
          fill={color}
        />
        <path
          d="M0 70L80 64C160 58 320 46 480 50C640 54 800 74 960 78C1120 82 1280 70 1360 64L1440 58"
          fill="none"
          stroke="rgba(200, 16, 46, 0.16)"
          strokeWidth="2"
          strokeDasharray="1000"
          className="animate-[drawLine_1.8s_ease-out_forwards]"
        />
      </svg>
    </div>
  );
}
