import type { Metadata } from "next";
import { AmbientBackground } from "@/components/AmbientBackground";
import { DownloadSection } from "@/components/DownloadSection";
import { FaqSection } from "@/components/FaqSection";
import { FeaturesSection } from "@/components/FeaturesSection";
import { HeroSection } from "@/components/HeroSection";
import { HighlightsSection } from "@/components/HighlightsSection";
import { JsonLd } from "@/components/JsonLd";
import { PricingSection } from "@/components/PricingSection";
import { SiteFooter } from "@/components/SiteFooter";
import { SubjectsSection } from "@/components/SubjectsSection";
import { buildHomeJsonLd, SITE_URL } from "@/data/site";

export const metadata: Metadata = {
  title: "Graduately — Aplikace na přípravu k maturitě, četba a testy",
  description:
    "Aplikace na přípravu k maturitě: 25 předmětů RVP, 800+ lekcí, výuková videa, 82 knih četby, testy nanečisto a AI tutor. Pro iOS, Android, Mac, Windows i Linux.",
  keywords: [
    "příprava na maturitu",
    "maturita",
    "aplikace na maturitu",
    "maturitní četba",
    "rozbory knih k maturitě",
    "maturitní otázky",
    "maturita nanečisto",
    "testy k maturitě",
    "Cermat příprava",
    "český jazyk maturita",
    "angličtina maturita",
    "matematika maturita",
    "Graduately",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  alternates: {
    canonical: `${SITE_URL}/`,
    languages: {
      cs: `${SITE_URL}/`,
      "x-default": `${SITE_URL}/`,
    },
  },
  openGraph: {
    type: "website",
    siteName: "Graduately",
    locale: "cs_CZ",
    url: `${SITE_URL}/`,
    title: "Graduately — Aplikace na přípravu k maturitě",
    description:
      "Maturita? To dáme. 25 předmětů podle RVP, 800+ lekcí, interaktivní výuková videa, 82 knih četby, AI tutor a Maturita nanečisto pro iOS, Android, macOS, Windows i Linux.",
    images: [
      {
        url: `${SITE_URL}/assets/images/og-image.png`,
        type: "image/png",
        width: 1200,
        height: 630,
        alt: "Graduately — aplikace na přípravu k maturitě s 25 předměty, 800+ lekcemi a 82 knihami četby",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Graduately — Aplikace na přípravu k maturitě",
    description:
      "25 předmětů podle RVP, 800+ lekcí, interaktivní výuková videa, 82 knih maturitní četby, Maturita nanečisto a GradAI tutor.",
    images: [
      {
        url: `${SITE_URL}/assets/images/og-image.png`,
        alt: "Graduately — aplikace na přípravu k maturitě",
      },
    ],
  },
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={buildHomeJsonLd()} />
      <a className="skip-link" href="#obsah">
        Přeskočit na obsah
      </a>
      <div id="top" className="relative">
        <AmbientBackground orbs />
        <HeroSection />
        <main id="obsah">
          <HighlightsSection />
          <SubjectsSection />
          <FeaturesSection />
          <PricingSection />
          <FaqSection />
          <DownloadSection />
        </main>
        <SiteFooter />
      </div>
    </>
  );
}
