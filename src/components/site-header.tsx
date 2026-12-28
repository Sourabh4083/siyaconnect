"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { localePath, switchLanguagePath, type Lang } from "@/i18n/config";
import { Logo } from "./logo";

export type HeaderLabels = {
  solutions: string;
  features: string;
  howItWorks: string;
  pricing: string;
  compare: string;
  about: string;
  contact: string;
  bookDemo: string;
  menu: string;
  close: string;
};

/** One link to the same page in the other language. */
function LanguageSwitch({ lang, pathname }: { lang: Lang; pathname: string }) {
  const other: Lang = lang === "en" ? "hi" : "en";
  return (
    <Link href={switchLanguagePath(pathname, other)} hrefLang={other} lang={other} className="px-1 py-3 font-semibold text-ink underline underline-offset-4 hover:text-brand-700">
      {other === "hi" ? "हिंदी" : "English"}
    </Link>
  );
}

export function SiteHeader({ lang, labels }: { lang: Lang; labels: HeaderLabels }) {
  const pathname = usePathname();
  const [openOn, setOpenOn] = useState<string | null>(null);
  // The menu is open only for the page it was opened on, so it closes by itself after a link is followed.
  const open = openOn === pathname;

  const nav = [
    { href: "/solutions", label: labels.solutions },
    { href: "/features", label: labels.features },
    { href: "/how-it-works", label: labels.howItWorks },
    { href: "/pricing", label: labels.pricing },
    { href: "/compare", label: labels.compare },
  ].map((n) => ({ ...n, href: localePath(lang, n.href) }));
  // Only in the phone menu; on wide screens these are in the footer.
  const more = [
    { href: localePath(lang, "/about"), label: labels.about },
    { href: localePath(lang, "/contact"), label: labels.contact },
  ];
  const demoHref = `${localePath(lang, "/contact")}#enquiry`;
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white">
      <div className="shell flex items-center justify-between gap-6 py-2.5">
        <Logo href={localePath(lang, "/")} />
        <nav className="hidden items-center gap-5 whitespace-nowrap lg:flex xl:gap-7">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              aria-current={isActive(n.href) ? "page" : undefined}
              className={isActive(n.href) ? "py-3 font-bold text-brand-700" : "py-3 font-medium text-ink hover:text-brand-700"}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <LanguageSwitch lang={lang} pathname={pathname} />
          <Link href={demoHref} className="btn-primary hidden sm:inline-flex">
            {labels.bookDemo}
          </Link>
          <button
            type="button"
            className="grid h-12 w-12 place-items-center rounded bg-brand-600 text-white lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? labels.close : labels.menu}
            onClick={() => setOpenOn(open ? null : pathname)}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>
      <nav id="mobile-menu" hidden={!open} className="border-t border-slate-200 bg-white lg:hidden">
        <ul className="shell divide-y divide-slate-100 py-2">
          {[...nav, ...more].map((n) => (
            <li key={n.href}>
              <Link
                href={n.href}
                onClick={() => setOpenOn(null)}
                aria-current={isActive(n.href) ? "page" : undefined}
                className={`block py-3 text-lg ${isActive(n.href) ? "font-semibold text-brand-700" : "text-slate-700"}`}
              >
                {n.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="shell pb-4">
          <Link href={demoHref} onClick={() => setOpenOn(null)} className="btn-primary btn-lg w-full">
            {labels.bookDemo}
          </Link>
        </div>
      </nav>
    </header>
  );
}
