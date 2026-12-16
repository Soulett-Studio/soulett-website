import type { Metadata } from "next";
import { Bagel_Fat_One, Chiron_GoRound_TC } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { instagramHref, seo, site, tiktokHref } from "@/content/site";
import "./globals.css";

const bagel = Bagel_Fat_One({ weight: "400", subsets: ["latin"], display: "swap", variable: "--font-bagel" });
const chiron = Chiron_GoRound_TC({ weight: ["400", "700"], subsets: ["latin"], display: "swap", variable: "--font-chiron" });

export const metadata: Metadata = {
  metadataBase: new URL("https://soulett.com"),
  title: seo.title,
  description: seo.description,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: site.name,
  url: "https://soulett.com",
  description: seo.description,
  email: site.email,
  address: {
    "@type": "PostalAddress",
    addressCountry: "EC",
  },
  areaServed: [
    { "@type": "Place", name: "Latin America" },
    { "@type": "Country", name: "Ecuador" },
  ],
  sameAs: [instagramHref, tiktokHref],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${bagel.variable} ${chiron.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
