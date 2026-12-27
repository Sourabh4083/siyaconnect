export const languages = ["en", "hi"] as const;
export type Lang = (typeof languages)[number];

/** English keeps the original URLs (Meta has them on record); Hindi lives under /hi. */
export function localePath(lang: Lang, path: string): string {
  if (lang === "en") return path;
  return path === "/" ? "/hi" : `/hi${path}`;
}

/** Pages that exist only in English (legal text). Hindi pages link to the English version. */
export const englishOnlyPaths = ["/privacy-policy", "/terms", "/data-deletion", "/refund-policy", "/acceptable-use"];

/** Given the current URL, return the same page in the other language (or that language's home). */
export function switchLanguagePath(pathname: string, to: Lang): string {
  const isHindi = pathname === "/hi" || pathname.startsWith("/hi/");
  const base = isHindi ? pathname.slice(3) || "/" : pathname;
  if (to === "hi" && englishOnlyPaths.some((p) => base === p || base.startsWith(`${p}/`))) return "/hi";
  return localePath(to, base);
}
