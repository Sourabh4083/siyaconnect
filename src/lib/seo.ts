import type { Metadata } from "next";
import { localePath, type Lang } from "@/i18n/config";

/** Title, description and the English/Hindi alternates for a page that exists in both languages. */
export function pageMetadata(lang: Lang, path: string, title: string, description?: string, absoluteTitle = false): Metadata {
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: localePath(lang, path),
      languages: { "en-IN": localePath("en", path), "hi-IN": localePath("hi", path), "x-default": localePath("en", path) },
    },
    openGraph: { title, description, locale: lang === "hi" ? "hi_IN" : "en_IN", url: localePath(lang, path) },
  };
}

/** JSON-LD script body, with "<" escaped as the Next.js guide recommends. */
export function jsonLd(data: object) {
  return { __html: JSON.stringify(data).replace(/</g, "\\u003c") };
}
