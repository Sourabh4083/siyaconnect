import type { MetadataRoute } from "next";
import { business } from "@/config/business";

const paths = ["", "/features", "/how-it-works", "/pricing", "/about", "/contact", "/privacy-policy", "/terms", "/data-deletion", "/refund-policy", "/acceptable-use"];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((p) => ({ url: `${business.siteUrl}${p}` }));
}
