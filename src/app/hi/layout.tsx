import { Anek_Devanagari } from "next/font/google";
import { SiteChrome } from "@/components/site-chrome";

const devanagari = Anek_Devanagari({ variable: "--font-devanagari", subsets: ["devanagari"], axes: ["wdth"] });

/** Hindi pages. The root layout keeps <html lang="en"> for the English and legal pages; this wrapper marks the Hindi content. */
export default function HindiLayout({ children }: LayoutProps<"/hi">) {
  return (
    <div lang="hi" className={`${devanagari.variable} flex min-h-full flex-1 flex-col font-sans`}>
      <SiteChrome lang="hi">{children}</SiteChrome>
    </div>
  );
}
