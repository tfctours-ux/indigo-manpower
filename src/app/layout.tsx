import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { ThemeProvider } from "next-themes";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { LoadingScreen } from "@/components/ui/LoadingScreen";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { dmSans, playfairDisplay } from "@/lib/fonts";
import "./globals.css";

/* ─── SITE CONSTANTS ─────────────────────────────────────────────────── */
const SITE_URL     = "https://www.indigomanpower.com";
const COMPANY_NAME = "IndiGo Manpower Promoters";
const SITE_DESCRIPTION =
  "IndiGo Manpower Promoters — POEPA-certified overseas recruitment agency in Gujranwala, Pakistan. Connecting skilled professionals with leading employers across Saudi Arabia, Qatar, UAE, Oman, and Bahrain since 2009.";

/* ─── SEO METADATA ───────────────────────────────────────────────────── */
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  title: {
    default:  `${COMPANY_NAME} | Overseas Recruitment Agency Pakistan`,
    template: `%s | ${COMPANY_NAME}`,
  },
  description: SITE_DESCRIPTION,

  keywords: [
    "overseas recruitment pakistan",
    "manpower agency gujranwala",
    "gulf jobs pakistan",
    "saudi arabia recruitment agency",
    "qatar manpower pakistan",
    "UAE jobs pakistan",
    "overseas employment promoter",
    "POEPA certified agency",
    "skilled workers gulf",
    "construction workers saudi arabia",
    "overseas employment bureau pakistan",
    "gulf manpower supplier",
  ],

  authors:   [{ name: COMPANY_NAME, url: SITE_URL }],
  creator:   COMPANY_NAME,
  publisher: COMPANY_NAME,

  alternates: { canonical: SITE_URL },

  robots: {
    index:               true,
    follow:              true,
    googleBot: {
      index:             true,
      follow:            true,
      "max-video-preview":    -1,
      "max-image-preview":    "large",
      "max-snippet":          -1,
    },
  },

  verification: {
    google: "google-site-verification-placeholder",
  },

  icons: {
    icon: [
      { url: "/favicon.png",          type: "image/png"               },
      { url: "/icons/icon-192.png",   sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512.png",   sizes: "512x512", type: "image/png" },
    ],
    apple:    "/apple-touch-icon.png",
    shortcut: "/favicon.png",
  },

  manifest: "/site.webmanifest",

  openGraph: {
    title:       `${COMPANY_NAME} | Overseas Recruitment Agency Pakistan`,
    description: SITE_DESCRIPTION,
    url:         SITE_URL,
    siteName:    COMPANY_NAME,
    images:      [{ url: "/og-image.jpg", width: 1200, height: 630, alt: `${COMPANY_NAME} – Gulf Recruitment` }],
    locale:      "en_PK",
    type:        "website",
  },

  twitter: {
    card:        "summary_large_image",
    title:       `${COMPANY_NAME} | Overseas Recruitment Agency Pakistan`,
    description: SITE_DESCRIPTION,
    images:      ["/og-image.jpg"],
  },

  other: {
    "geo.region":    "PK-PB",
    "geo.placename": "Gujranwala",
    "geo.position":  "32.1877;74.1945",
    ICBM:            "32.1877, 74.1945",
  },
};

/* ─── VIEWPORT ───────────────────────────────────────────────────────── */
export const viewport: Viewport = {
  width:              "device-width",
  initialScale:       1,
  maximumScale:       5,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F6F3EE" },
    { media: "(prefers-color-scheme: dark)",  color: "#111111" },
  ],
};

/* ─── STRUCTURED DATA ────────────────────────────────────────────────── */
const ADDRESS = {
  "@type":           "PostalAddress",
  streetAddress:     "Office #37, Jinnah Stadium",
  addressLocality:   "Gujranwala",
  addressRegion:     "Punjab",
  postalCode:        "52250",
  addressCountry:    "PK",
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type":    "Organization",
  name:       COMPANY_NAME,
  url:        SITE_URL,
  logo:       `${SITE_URL}/logo.png`,
  foundingDate: "2009",
  areaServed: ["SA", "QA", "AE", "OM", "BH"],
  contactPoint: [
    {
      "@type":              "ContactPoint",
      telephone:            "+92-55-3730255",
      contactType:          "customer service",
      availableLanguage:    ["English", "Urdu"],
      hoursAvailable: {
        "@type":            "OpeningHoursSpecification",
        dayOfWeek:          ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens:              "09:00",
        closes:             "18:00",
      },
    },
  ],
  address: ADDRESS,
  sameAs: [],
};

const localBusinessSchema = {
  "@context":      "https://schema.org",
  "@type":         "LocalBusiness",
  "@id":           SITE_URL,
  name:            COMPANY_NAME,
  url:             SITE_URL,
  logo:            `${SITE_URL}/logo.png`,
  image:           `${SITE_URL}/og-image.jpg`,
  description:     SITE_DESCRIPTION,
  telephone:       "+92-55-3730255",
  priceRange:      "$$",
  openingHours:    "Mo-Sa 09:00-18:00",
  address:         ADDRESS,
  geo: {
    "@type":    "GeoCoordinates",
    latitude:   32.1877,
    longitude:  74.1945,
  },
  hasMap: `https://maps.google.com/?q=32.1877,74.1945`,
};

/* ─── ROOT LAYOUT ────────────────────────────────────────────────────── */
export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html
      lang="en-PK"
      suppressHydrationWarning
      className={`
        ${playfairDisplay.variable}
        ${dmSans.variable}
        h-full antialiased
      `}
    >
      <body className="min-h-full bg-[var(--color-offwhite)] text-[var(--color-charcoal)] dark:bg-[#111111] dark:text-[#F4F1EC] overflow-x-hidden">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange={false}
        >
          {/* Loading splash */}
          <LoadingScreen />

          {/* Skip nav for accessibility */}
          <a
            href="#main-content"
            className="
              sr-only focus:not-sr-only
              focus:fixed focus:left-4 focus:top-4 focus:z-[150]
              focus:rounded-full focus:bg-[var(--color-primary)]
              focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-white
              focus:shadow-[var(--shadow-red)]
            "
          >
            Skip to main content
          </a>

          {/* Page shell */}
          <div className="relative flex min-h-screen flex-col">
            <Navbar />
            {children}
            <Footer />
          </div>

          {/* Floating WhatsApp CTA */}
          <WhatsAppButton />
        </ThemeProvider>

        {/* Analytics */}
        <Analytics />
        <SpeedInsights />

        {/* Structured data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([organizationSchema, localBusinessSchema]),
          }}
        />
      </body>
    </html>
  );
}
