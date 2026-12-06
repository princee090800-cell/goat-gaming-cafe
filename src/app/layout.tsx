import type { Metadata } from "next";
import { Barlow_Condensed, Manrope, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { business } from "@/config/business";

const display = Barlow_Condensed({ subsets: ["latin"], variable: "--font-display", weight: ["500", "600", "700"] });
const body = Manrope({ subsets: ["latin"], variable: "--font-body" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], variable: "--font-mono", weight: ["400", "500", "700"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://princee090800-cell.github.io/goat-gaming-cafe"),
  title: { default: "The G.O.A.T Gaming Café — Built for Greatness | Gaming Café, Bengaluru", template: "%s | The G.O.A.T Gaming Café" },
  description:
    "The G.O.A.T Gaming Café, Bengaluru — premium PC gaming, private PS5 lounges, racing simulator and pool across two branches: Jayanagar and New BEL Road. Built for greatness. Book your arena.",
  keywords: ["G.O.A.T Gaming Cafe", "gaming cafe Bengaluru", "gaming cafe Jayanagar", "gaming cafe New BEL Road", "PC gaming Bengaluru", "PS5 lounge Bengaluru", "racing simulator Bengaluru", "pool gaming cafe Bengaluru", "esports cafe Bengaluru"],
  openGraph: {
    type: "website",
    siteName: "The G.O.A.T Gaming Café",
    images: [{ url: "/images/real/arena-wide.webp", width: 1800, height: 1200, alt: "The G.O.A.T Gaming Café arena — real venue photograph" }],
  },
  twitter: { card: "summary_large_image" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "EntertainmentBusiness",
  name: "The G.O.A.T Gaming Café",
  description: "Premium gaming café and esports brand in Bengaluru — PC gaming, private PS5 lounges, racing simulator, pool and snacks across Jayanagar and New BEL Road.",
  url: business.officialSite,
  sameAs: [business.instagramUrl],
  department: business.branches.map((b) => ({
    "@type": "EntertainmentBusiness",
    name: `The G.O.A.T Gaming Café — ${b.name}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: b.address,
      addressLocality: "Bengaluru",
      addressRegion: "Karnataka",
      postalCode: b.id === "jayanagar" ? "560011" : "560054",
      addressCountry: "IN",
    },
    telephone: b.phoneDisplay,
    openingHours: "Mo-Su 08:00-23:00",
  })),
  aggregateRating: { "@type": "AggregateRating", ratingValue: "4.7", bestRating: "5" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <head>
        <link rel="icon" href={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/favicon.svg`} type="image/svg+xml" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-[100] focus:bg-navy focus:text-warmwhite focus:px-4 focus:py-2">Skip to content</a>
        <Nav />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
