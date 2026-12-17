import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Archivo } from "next/font/google";

import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { LeadTracking } from "@/components/lead-tracking";
import { siteConfig } from "@/config/site";
import "./globals.css";

// Headings and prices. Body text uses the device's own font (see globals.css), so only
// this one font file is downloaded. The width axis gives the wide poster headlines.
const displayFont = Archivo({
  variable: "--font-display",
  subsets: ["latin"],
  axes: ["wdth"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name}: ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  // Inherited whole by every page that does not set its own openGraph, so nothing
  // page-specific (such as url) belongs here.
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    locale: "en_US",
  },
  twitter: { card: "summary_large_image" },
  keywords: [
    "Hotzonex",
    "IT company Juba",
    "IT solutions South Sudan",
    "Starlink installation Juba",
    "MikroTik South Sudan",
    "network installation Juba",
    "CCTV installation Juba",
    "website development South Sudan",
  ],
  // Google Search Console ownership of https://www.hotzonex.dev/ (the code is public by design).
  verification: { google: "5zldfElnyTTP5dP7u2kvVuKQXwPRSrf-siaptB9RM1o" },
  // "./" is the page's own address, so each page names itself (not the home page) as the main copy.
  alternates: { canonical: "./" },
};

/**
 * Tells search engines who runs the site, what it offers and where. The @id is the company's
 * one name on the web: Hotzonex Cloud (hotzonex.net) names this same @id as its publisher, so
 * Google sees one business behind both sites.
 */
const businessJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${siteConfig.url}/#organization`,
  name: siteConfig.name,
  alternateName: siteConfig.shortName,
  description: siteConfig.description,
  url: siteConfig.url,
  logo: `${siteConfig.url}/brand/hotzonex-mark-512.png`,
  image: `${siteConfig.url}/opengraph-image`,
  email: siteConfig.contact.email,
  telephone: siteConfig.contact.phone,
  address: { "@type": "PostalAddress", addressLocality: "Juba", addressCountry: "SS" },
  areaServed: { "@type": "Country", name: "South Sudan" },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: "08:00",
    closes: "17:00",
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "IT services",
    itemListElement: siteConfig.services.map((service) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: service.title, url: `${siteConfig.url}/services/${service.slug}` },
    })),
  },
  // The company's own software product, described in full on its own site.
  makesOffer: {
    "@type": "Offer",
    itemOffered: {
      "@type": "SoftwareApplication",
      "@id": `${siteConfig.cloudUrl}/#software`,
      name: "Hotzonex Cloud",
      url: `${siteConfig.cloudUrl}/`,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web, Android, iOS",
    },
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${displayFont.variable} h-full antialiased`}>
      <body className="min-h-full bg-background text-foreground">
        <script
          type="application/ld+json"
          // "<" is escaped so the payload can never close the script tag early.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(businessJsonLd).replace(/</g, "\\u003c") }}
        />
        <div className="flex min-h-screen flex-col">
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <LeadTracking />
          <Analytics />
        </div>
      </body>
    </html>
  );
}
