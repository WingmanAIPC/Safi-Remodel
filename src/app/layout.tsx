import type { Metadata, Viewport } from "next";
import { Fragment_Mono, Fraunces, Herr_Von_Muellerhoff, Schibsted_Grotesk } from "next/font/google";
import { Cursor } from "@/components/fx/Cursor";
import { RevealObserver } from "@/components/fx/RevealObserver";
import { SmoothScroll } from "@/components/fx/SmoothScroll";
import { StatusBarTint } from "@/components/fx/StatusBarTint";
import { hours, site } from "@/lib/site";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz", "SOFT"],
  display: "swap",
});

const schibsted = Schibsted_Grotesk({
  variable: "--font-schibsted",
  subsets: ["latin"],
  display: "swap",
});

const fragment = Fragment_Mono({
  variable: "--font-fragment",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const herr = Herr_Von_Muellerhoff({
  variable: "--font-herr",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Safi Wine Bar | OTR's Neighborhood Wine Bar in Cincinnati, OH",
    template: "%s | Safi Wine Bar",
  },
  description: site.description,
  keywords: [
    "OTR wine bar",
    "Over-the-Rhine wine bar",
    "Cincinnati wine bar",
    "natural wine Cincinnati",
    "wine by the glass Cincinnati",
    "private events OTR",
    "Safi Wine Bar",
    "Chef Jose Salazar",
  ],
  openGraph: {
    type: "website",
    siteName: site.name,
    title: "Safi Wine Bar | OTR's neighborhood wine bar",
    description: site.description,
    url: site.url,
  },
  twitter: {
    card: "summary_large_image",
    title: "Safi Wine Bar | OTR's neighborhood wine bar",
    description: site.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#07484B",
  colorScheme: "light",
  viewportFit: "cover",
};

const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const hhmm = (minutes: number) =>
  `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "BarOrPub",
  name: site.name,
  description: site.description,
  url: site.url,
  telephone: "+1-513-763-1201",
  priceRange: "$$",
  servesCuisine: ["Wine", "Cocktails", "Mediterranean-inspired small plates"],
  image: `${site.url}/opengraph-image.png`,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: site.address.region,
    postalCode: site.address.postalCode,
    addressCountry: "US",
  },
  geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
  openingHoursSpecification: hours
    .filter((day) => day.open !== null && day.close !== null)
    .map((day) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: dayNames[day.day],
      opens: hhmm(day.open!),
      closes: hhmm(day.close!),
    })),
  sameAs: [site.links.instagram],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${schibsted.variable} ${fragment.variable} ${herr.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <StatusBarTint />
        <a
          href="#main"
          className="eyebrow fixed left-4 top-4 z-[200] -translate-y-24 rounded-full bg-tangerine px-5 py-3 text-white transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>
        <SmoothScroll>{children}</SmoothScroll>
        <RevealObserver />
        <Cursor />
        <div className="grain" aria-hidden />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
