import type { Metadata } from "next";

const baseUrl = "https://speedocodesystems.online";

export const metadata: Metadata = {
  title: "Free Shopify Growth Audit",
  description:
    "Get a free Shopify growth audit from Growtix. We identify funnel leaks across ads, CRO, and retention, then share a practical roadmap within 24 hours.",
  alternates: {
    canonical: `${baseUrl}/free-audit`,
  },
  openGraph: {
    type: "website",
    url: `${baseUrl}/free-audit`,
    siteName: "Growtix",
    title: "Free Shopify Growth Audit | Growtix",
    description:
      "Tell us about your store and get a free, actionable growth audit focused on ROAS, conversion, and retention.",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Growtix Free Shopify Growth Audit",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Shopify Growth Audit | Growtix",
    description:
      "Free Shopify growth audit with practical recommendations for ads, CRO, and retention.",
    images: ["/twitter-image.png"],
  },
};

export default function FreeAuditLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}

