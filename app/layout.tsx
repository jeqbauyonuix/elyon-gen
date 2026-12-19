import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { business, location } from "@/lib/business";
import "./globals.css";
import "./motion.css";

const montserrat = localFont({
  src: "./fonts/montserrat.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--montserrat",
});

const site =
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : undefined);
const title = `${business.name} | ${location}`;
const description = `Rent event lighting and sound systems for birthdays, weddings, church events and programs. Contact Elyon Gen in ${location} for a quote and availability.`;

export const metadata: Metadata = {
  metadataBase: new URL(site || "http://localhost:3000"),
  title,
  description,
  alternates: site ? { canonical: "/" } : undefined,
  openGraph: {
    type: "website",
    title,
    description,
    siteName: business.name,
    locale: "en_PH",
    url: site,
    images: [
      {
        url: "/images/cover.jpg",
        width: 2033,
        height: 774,
        alt: business.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/cover.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#06282B",
  viewportFit: "cover",
};

const localBusiness = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: business.name,
  description,
  telephone: business.telephone,
  email: business.email,
  sameAs: [business.facebook],
  url: site,
  image: site ? new URL("/images/cover.jpg", site).href : undefined,
  address: {
    "@type": "PostalAddress",
    addressLocality: business.city,
    addressRegion: business.province,
    postalCode: business.postalCode,
    addressCountry: "PH",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={montserrat.variable}
      data-scroll-behavior="smooth"
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusiness).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}
