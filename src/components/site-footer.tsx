import Link from "next/link";
import { cacheLife } from "next/cache";
import { business, formatAddress } from "@/config/business";
import { getDict } from "@/content";
import { localePath, type Lang } from "@/i18n/config";
import { Logo } from "./logo";

/** Shown on every public page: Meta checks that the legal name and contact details are visible. */
export function SiteFooter({ lang = "en" }: { lang?: Lang }) {
  const t = getDict(lang);
  const groups = [
    {
      title: t.footer.product,
      links: [
        { href: localePath(lang, "/features"), label: t.nav.features },
        { href: localePath(lang, "/how-it-works"), label: t.nav.howItWorks },
        { href: localePath(lang, "/pricing"), label: t.nav.pricing },
        { href: localePath(lang, "/compare"), label: t.nav.compare },
      ],
    },
    {
      title: t.footer.solutions,
      links: [
        { href: localePath(lang, "/solutions"), label: t.common.seeSolutions },
        ...t.audiences.map((a) => ({ href: localePath(lang, `/for/${a.slug}`), label: a.title })),
      ],
    },
    {
      title: t.footer.company,
      links: [
        { href: localePath(lang, "/about"), label: t.footer.aboutUs },
        { href: localePath(lang, "/contact"), label: t.nav.contact },
      ],
    },
    {
      // Legal pages exist in English only.
      title: t.footer.legal,
      links: [
        { href: "/privacy-policy", label: t.footer.privacy },
        { href: "/terms", label: t.footer.terms },
        { href: "/data-deletion", label: t.footer.dataDeletion },
        { href: "/refund-policy", label: t.footer.refund },
        { href: "/acceptable-use", label: t.footer.acceptableUse },
      ],
    },
  ];

  return (
    <footer className="mt-auto bg-ink text-[#cfdaf7]">
      <div className="shell grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-6">
        <div className="sm:col-span-2">
          <Logo light href={localePath(lang, "/")} />
          <p className="mt-4 max-w-sm text-sm leading-6">{t.footer.tagline}</p>
          <address className="mt-6 space-y-1 text-sm not-italic">
            <p className="font-medium text-white">{business.legalName}</p>
            <p>{formatAddress()}</p>
            <p>
              {t.footer.phone}: <a href={`tel:${business.phone.replace(/\s/g, "")}`} className="hover:text-white">{business.phone}</a>
            </p>
            <p>
              {t.footer.email}: <a href={`mailto:${business.supportEmail}`} className="hover:text-white">{business.supportEmail}</a>
            </p>
            <p>{t.footer.udyam}: {business.udyamNumber}</p>
            {business.gstin ? <p>GSTIN: {business.gstin}</p> : null}
          </address>
        </div>
        {groups.map((g) => (
          <div key={g.title}>
            <h3 className="text-sm font-semibold text-white">{g.title}</h3>
            <ul className="mt-3 text-sm">
              {g.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="block py-1.5 hover:text-white hover:underline">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-[#4a5a8c]">
        <div className="shell flex flex-col gap-2 py-6 text-xs sm:flex-row sm:justify-between sm:gap-8">
          <p className="shrink-0">
            © <Year /> {business.legalName}. {t.footer.rights}
          </p>
          <p className="max-w-2xl sm:text-right">{t.footer.trademark}</p>
        </div>
      </div>
    </footer>
  );
}

async function Year() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}
