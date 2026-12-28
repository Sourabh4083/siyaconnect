import type { Metadata } from "next";
import { Anek_Latin } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { business } from "@/config/business";
import "./globals.css";

// The width axis gives the narrow headlines (see the `display` utility in globals.css).
const anek = Anek_Latin({ variable: "--font-anek", subsets: ["latin"], axes: ["wdth"] });

// Public value from Meta Brand safety > Domains; the env var can override it.
const domainVerification = process.env.META_DOMAIN_VERIFICATION || "pdtjcyrn1q8ya8mi8kpkkdat6h4c6e";

export const metadata: Metadata = {
  metadataBase: new URL(business.siteUrl),
  title: {
    default: `${business.brandName}: Click-to-WhatsApp ads to verified shop sales`,
    template: `%s | ${business.brandName}`,
  },
  description:
    "SiyaConnect captures leads from Meta (Facebook & Instagram) ads, manages every conversation on the official WhatsApp Business Platform, and verifies each conversion at billing in the shop's ERP, so you see the billed amount against the ad spend of every campaign.",
  openGraph: { siteName: business.brandName, type: "website", locale: "en_IN" },
  // Meta Business Manager > Brand safety > Domains > "Meta-tag verification"
  ...(domainVerification ? { other: { "facebook-domain-verification": domainVerification } } : {}),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${anek.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
