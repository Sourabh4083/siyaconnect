import type { ReactNode } from "react";
import { getDict } from "@/content";
import type { Lang } from "@/i18n/config";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

/** Header + page + footer, in the given language. Used by the English and the Hindi layout. */
export function SiteChrome({ lang, children }: { lang: Lang; children: ReactNode }) {
  const t = getDict(lang);
  return (
    <>
      <SiteHeader
        lang={lang}
        labels={{ ...t.nav, bookDemo: t.common.bookDemoShort, menu: t.common.menu, close: t.common.close }}
      />
      <main className="flex-1">{children}</main>
      <SiteFooter lang={lang} />
    </>
  );
}
