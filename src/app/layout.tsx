import type { Metadata, Viewport } from "next";
import { Fraunces, Sora } from "next/font/google";
import type { ReactNode } from "react";
import { SITE_URL } from "@/data/site";
import "@/styles/globals.css";

const fraunces = Fraunces({
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

const sora = Sora({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sora",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#e07a5f",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: "Graduately",
  authors: [{ name: "Graduately" }],
  appleWebApp: {
    title: "Graduately",
  },
  manifest: "/assets/site.webmanifest",
  icons: {
    icon: [
      { url: "/assets/icons/favicon.svg", type: "image/svg+xml" },
      { url: "/assets/icons/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/assets/icons/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/assets/icons/favicon.ico", sizes: "any" },
    ],
    apple: [{ url: "/assets/icons/apple-touch-icon.png", sizes: "180x180" }],
  },
  other: {
    "seznam-wmt": "rW6MaAY6hh0BMd7e9TEiqJcvXcFmY4J9",
    "msvalidate.01": "B868D67DB43890A44C799D4E69E73CA7",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="cs" className={`${fraunces.variable} ${sora.variable}`}>
      <body>{children}</body>
    </html>
  );
}
