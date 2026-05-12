import type { Metadata } from "next";
import { companyInfo, siteConfig } from "@/lib/constants";

interface MetadataInput {
  title: string;
  description: string;
  path?: string;
  image?: string;
}

export function generateMetadata({
  title,
  description,
  path = "",
  image = "/og-image.jpg",
}: MetadataInput): Metadata {
  const url = `${siteConfig.url}${path}`;

  return {
    title: `${title} | ${companyInfo.name}`,
    description,
    alternates: {
      canonical: url,
    },
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: companyInfo.name,
      images: [{ url: image, width: 1200, height: 630 }],
      locale: "en_PK",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

export const generatePageMetadata = generateMetadata;
