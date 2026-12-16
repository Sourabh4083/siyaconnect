import Link from "next/link";
import { cacheLife } from "next/cache";
import { business, formatAddress } from "@/config/business";
import { Logo } from "./logo";

const groups = [
  {
    title: "Product",
    links: [
      { href: "/features", label: "Features" },
      { href: "/how-it-works", label: "How it works" },
      { href: "/pricing", label: "Pricing" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About us" },
      { href: "/contact", label: "Contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/privacy-policy", label: "Privacy Policy" },
      { href: "/terms", label: "Terms of Service" },
      { href: "/data-deletion", label: "Data Deletion" },
      { href: "/refund-policy", label: "Refund & Cancellation" },
      { href: "/acceptable-use", label: "Acceptable Use & Opt-in" },
    ],
  },
];

/** Shown on every public page: Meta checks that the legal name and contact details are visible. */
export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-slate-800 bg-slate-950 text-slate-400">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-5">
        <div className="md:col-span-2">
          <Logo light />
          <p className="mt-4 max-w-sm text-sm leading-6">
            The shop ERP with WhatsApp built in: billing, stock, staff and customers, with every Meta ad measured by real bills.
          </p>
          <address className="mt-6 space-y-1 text-sm not-italic">
            <p className="font-medium text-slate-200">{business.legalName}</p>
            <p>{formatAddress()}</p>
            <p>
              Phone: <a href={`tel:${business.phone.replace(/\s/g, "")}`} className="hover:text-white">{business.phone}</a>
            </p>
            <p>
              Email: <a href={`mailto:${business.supportEmail}`} className="hover:text-white">{business.supportEmail}</a>
            </p>
            <p>Udyam Registration No.: {business.udyamNumber}</p>
            {business.gstin ? <p>GSTIN: {business.gstin}</p> : null}
          </address>
        </div>
        {groups.map((g) => (
          <div key={g.title}>
            <h3 className="text-sm font-semibold text-slate-200">{g.title}</h3>
            <ul className="mt-4 space-y-2 text-sm">
              {g.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-slate-800">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 text-xs sm:flex-row sm:justify-between">
          <p>
            © <Year /> {business.legalName}. All rights reserved.
          </p>
          <p>
            WhatsApp, Facebook, Instagram and Meta are trademarks of Meta Platforms, Inc. {business.brandName} is an
            independent business and is not affiliated with or endorsed by Meta.
          </p>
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
