import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { business } from "@/config/business";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

// Public value from Meta Brand safety > Domains; the env var can override it.
const domainVerification = process.env.META_DOMAIN_VERIFICATION || "pdtjcyrn1q8ya8mi8kpkkdat6h4c6e";

export const metadata: Metadata = {
  metadataBase: new URL(business.siteUrl),
  title: {
    default: `${business.brandName}: Meta Lead Ads to WhatsApp to verified shop sales`,
    template: `%s | ${business.brandName}`,
  },
  description:
    "SiyaConnect captures leads from Meta (Facebook & Instagram) ads, manages every conversation on the official WhatsApp Business Platform, and verifies each conversion at billing in the shop's ERP, so you know the exact profit of every campaign.",
  openGraph: { siteName: business.brandName, type: "website", locale: "en_IN" },
  // Meta Business Manager > Brand safety > Domains > "Meta-tag verification"
  ...(domainVerification ? { other: { "facebook-domain-verification": domainVerification } } : {}),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">{children}</body>
    </html>
  );
}
