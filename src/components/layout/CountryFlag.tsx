import Image from "next/image";
import { cn } from "@/lib/utils";

const flagAccents: Record<string, string> = {
  "Saudi Arabia": "#0D8F4F",
  Qatar: "#8A1538",
  Bahrain: "#CE1126",
  Oman: "#DB161B",
  UAE: "#00732F",
};

const countryImages: Partial<Record<string, string>> = {
  "Saudi Arabia": "/images/saudi-arabia.webp",
  Bahrain: "/images/bahrain.webp",
  Oman: "/images/oman.webp",
  UAE: "/images/uae.webp",
};

interface CountryFlagProps {
  country: string;
  className?: string;
}

export function CountryFlag({ country, className }: CountryFlagProps) {
  const imageSrc = countryImages[country];
  const accent = flagAccents[country] ?? "#C8102E";

  if (imageSrc) {
    return (
      <div
        role="img"
        aria-label={`${country} destination image`}
        className={cn("relative h-8 w-12 overflow-hidden rounded-md shadow-sm", className)}
      >
        <Image
          src={imageSrc}
          alt={`${country} destination`}
          fill
          sizes="(min-width: 1024px) 180px, 240px"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
    );
  }

  return (
    <svg
      viewBox="0 0 44 30"
      role="img"
      aria-label={`${country} flag mark`}
      className={cn("h-8 w-12 rounded-md shadow-sm", className)}
    >
      <rect width="44" height="30" rx="5" fill="#F8F5F0" />
      <rect width="14" height="30" rx="5" fill={accent} />
      <path d="M14 0h30v10H14z" fill={country === "UAE" ? "#00732F" : accent} />
      <path d="M14 10h30v10H14z" fill="#FFFFFF" />
      <path
        d="M14 20h30v10H14z"
        fill={country === "Saudi Arabia" ? accent : country === "Qatar" ? "#8A1538" : "#111111"}
      />
    </svg>
  );
}
