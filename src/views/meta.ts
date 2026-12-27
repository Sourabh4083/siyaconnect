import type { Metadata } from "next";
import { getDict } from "@/content";
import type { Lang } from "@/i18n/config";
import { pageMetadata } from "@/lib/seo";

/** Metadata for every page that exists in both languages, keyed by page. */
export const meta = {
  home: (lang: Lang): Metadata => pageMetadata(lang, "/", getDict(lang).home.metaTitle, getDict(lang).home.metaDescription, true),
  features: (lang: Lang): Metadata => pageMetadata(lang, "/features", getDict(lang).features.metaTitle, getDict(lang).features.metaDescription),
  howItWorks: (lang: Lang): Metadata => pageMetadata(lang, "/how-it-works", getDict(lang).howItWorks.metaTitle, getDict(lang).howItWorks.metaDescription),
  pricing: (lang: Lang): Metadata => pageMetadata(lang, "/pricing", getDict(lang).pricing.metaTitle, getDict(lang).pricing.metaDescription),
  compare: (lang: Lang): Metadata => pageMetadata(lang, "/compare", getDict(lang).compare.metaTitle, getDict(lang).compare.metaDescription),
  about: (lang: Lang): Metadata => pageMetadata(lang, "/about", getDict(lang).about.metaTitle),
  contact: (lang: Lang): Metadata => pageMetadata(lang, "/contact", getDict(lang).contact.metaTitle, getDict(lang).contact.intro),
  solutions: (lang: Lang): Metadata => pageMetadata(lang, "/solutions", getDict(lang).solutionsPage.metaTitle, getDict(lang).solutionsPage.metaDescription),
};
