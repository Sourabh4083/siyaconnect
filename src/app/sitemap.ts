import type { MetadataRoute } from "next";
import { business } from "@/config/business";
import { en } from "@/content/en";
import { localePath } from "@/i18n/config";

/** Pages available in English and Hindi. */
const translated = [
  "/",
  "/solutions",
  ...en.solutions.map((s) => `/solutions/${s.slug}`),
  ...en.audiences.map((a) => `/for/${a.slug}`),
  "/features",
  "/how-it-works",
  "/pricing",
  "/compare",
  "/about",
  "/contact",
];
const englishOnly = ["/privacy-policy", "/terms", "/data-deletion", "/refund-policy", "/acceptable-use"];

const abs = (p: string) => `${business.siteUrl}${p === "/" ? "" : p}`;

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...translated.flatMap((p) => {
      const languages = { "en-IN": abs(localePath("en", p)), "hi-IN": abs(localePath("hi", p)) };
      return [
        { url: abs(localePath("en", p)), alternates: { languages } },
        { url: abs(localePath("hi", p)), alternates: { languages } },
      ];
    }),
    ...englishOnly.map((p) => ({ url: abs(p) })),
  ];
}
