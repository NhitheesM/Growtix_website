import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import { OrganizationJsonLd, WebsiteJsonLd, LocalBusinessJsonLd } from "@/components/JsonLd";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

const baseUrl = "https://speedocodesystems.online";

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: "Growtix by Speedocode Systems | Shopify Growth Operators — Scale from ₹1L to ₹10L+/Month",
    template: "%s | Growtix",
  },
  description: "Shopify Growth Operators — We build and operate your entire growth engine. Ads, CRO, and retention systems that scale your Shopify store profitably from ₹1L to ₹10L+/month.",
  keywords: [
    "shopify growth agency",
    "shopify scaling",
    "ecommerce growth operator",
    "shopify ads management",
    "ROAS optimization",
    "shopify CRO",
    "conversion rate optimization shopify",
    "shopify email marketing",
    "klaviyo flows",
    "shopify retention marketing",
    "meta ads shopify",
    "google ads ecommerce",
    "shopify revenue growth",
    "ecommerce growth partner",
    "D2C brand scaling",
    "shopify store optimization",
  ],
  authors: [{ name: "Growtix by Speedocode Systems" }],
  creator: "Speedocode Systems",
  publisher: "Speedocode Systems",
  icons: {
    icon: "/favicon.svg",
    apple: "/favicon.svg",
  },
  manifest: "/manifest.json",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: baseUrl,
    siteName: "Growtix",
    title: "Growtix by Speedocode Systems | Shopify Growth Operators — Scale from ₹1L to ₹10L+/Month",
    description: "We build and operate full-funnel growth engines for Shopify brands. Ads + CRO + Retention. Book a free Growth Audit.",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Growtix - Shopify Growth Operators",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Growtix | Shopify Growth Operators — Scale Profitably",
    description: "Full-funnel Shopify growth engine: Ads, CRO, Retention. Book a free Growth Audit.",
    images: ["/twitter-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: baseUrl,
  },
  category: "ecommerce",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <OrganizationJsonLd />
        <WebsiteJsonLd />
        <LocalBusinessJsonLd />
      </head>
      <body
        className={`${spaceGrotesk.variable} ${inter.variable} antialiased bg-background text-foreground`}
      >
        {children}
      </body>
    </html>
  );
}
