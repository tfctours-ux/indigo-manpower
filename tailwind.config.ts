import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#C8102E",
        crimson: "#8B0000",
        offwhite: "#F8F5F0",
        charcoal: "#1A1A1A",
        "warm-gray": "#4A4A4A",
        surface: "var(--color-surface)",
        border: "var(--color-border)",
      },
      fontFamily: {
        display: ["var(--font-display)"],
        cormorant: ["var(--font-display)"],
        body: ["var(--font-body)"],
        "dm-sans": ["var(--font-body)"],
        accent: ["var(--font-accent)"],
        bebas: ["var(--font-accent)"],
        "source-sans": ["var(--font-body)"],
        mono: ["var(--font-mono)"],
      },
      boxShadow: {
        red: "var(--shadow-red)",
      },
      backgroundImage: {
        "gradient-red": "linear-gradient(135deg, #8B0000, #C8102E, #D91535)",
        "gradient-dark": "linear-gradient(135deg, #111111, #1A1A1A)",
      },
      transitionTimingFunction: {
        premium: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      borderRadius: {
        brand: "var(--radius)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "slide-in": {
          "0%": { opacity: "0", transform: "translateX(-18px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.5s ease-out both",
        "fade-in": "fade-in 0.45s ease-out both",
        "slide-in": "slide-in 0.45s ease-out both",
      },
    },
  },
  plugins: [],
};

export default config;
