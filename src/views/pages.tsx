import Link from "next/link";
import { Check, Clock, Mail, MapPin, MessageCircle, Minus, Phone, X } from "lucide-react";
import { business, formatAddress } from "@/config/business";
import { getDict } from "@/content";
import { EnquiryForm } from "@/components/enquiry-form";
import { EnquirySection } from "@/components/enquiry-section";
import { PageHero } from "@/components/page-hero";
import { ProductScreen, screenKeys } from "@/components/showcase/screens";
import { ShowcaseTabs } from "@/components/showcase/showcase-tabs";
import { localePath, type Lang } from "@/i18n/config";

export function FeaturesView({ lang }: { lang: Lang }) {
  const t = getDict(lang);
  const f = t.features;
  return (
    <>
      <PageHero eyebrow={f.eyebrow} title={f.title} intro={f.intro} />
      <div className="shell py-20">
        {f.sections.map((s) => (
          <section key={s.key} className="grid gap-x-12 gap-y-4 border-t-[3px] border-ink py-8 lg:grid-cols-[1fr_2fr]">
            <h2 className="h-block">{s.title}</h2>
            <ul className="gap-x-10 text-lg leading-normal md:columns-2">
              {s.items.map((i) => (
                <li key={i} className="flex break-inside-avoid gap-2.5 pb-3">
                  <Check className="mt-1 h-5 w-5 shrink-0 text-wa-700" aria-hidden /> {i}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <section className="bg-brand-100 py-20">
        <div className="shell">
          <h2 className="h-section max-w-4xl">{t.home.showcaseTitle}</h2>
          <p className="lead mb-8 mt-4">{t.home.showcaseIntro}</p>
          <ShowcaseTabs
            tabs={screenKeys.map((k) => ({
              key: k,
              label: t.showcase[k].label,
              caption: t.showcase[k].caption,
              screen: <ProductScreen name={k} sampleLabel={t.common.sampleData} />,
            }))}
          />
        </div>
      </section>
      <EnquirySection lang={lang} title={t.home.ctaTitle} text={t.home.ctaText} />
    </>
  );
}

export function HowItWorksView({ lang }: { lang: Lang }) {
  const t = getDict(lang);
  const h = t.howItWorks;
  return (
    <>
      <PageHero eyebrow={h.eyebrow} title={h.title} />
      <div className="shell py-20">
        <ol>
          {h.steps.map((s, i) => (
            <li key={s.title} className="grid gap-x-12 gap-y-3 border-t-[3px] border-ink py-8 md:grid-cols-[5rem_1fr_1.4fr]">
              <span aria-hidden className="display text-[4.5rem] text-brand-600">{i + 1}</span>
              <h2 className="h-block">{s.title}</h2>
              <p className="text-lg leading-normal text-slate-600">{s.text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-12 flex flex-wrap gap-3">
          <Link href={`${localePath(lang, "/contact")}#enquiry`} className="btn-primary btn-lg">{t.common.bookDemo}</Link>
          <Link href={localePath(lang, "/features")} className="btn-secondary btn-lg">{t.common.seeFeatures}</Link>
        </div>
      </div>
    </>
  );
}

export function PricingView({ lang }: { lang: Lang }) {
  const t = getDict(lang);
  const p = t.pricing;
  return (
    <>
      <PageHero eyebrow={p.eyebrow} title={p.title} intro={p.intro} />
      <section className="bg-pink py-16">
        <ul className="shell">
          {p.plans.map((plan) => (
            <li key={plan.key} className="border-t-[3px] border-ink pb-12 pt-5">
              {plan.featured ? <p className="mb-3 inline-block -rotate-2 rounded-[50%/46%] border-[3px] border-brand-600 px-5 py-1.5 font-bold text-brand-700">{p.mostPopular}</p> : null}
              <div className="display flex flex-wrap items-baseline gap-x-4 gap-y-1 text-[clamp(2.6rem,6vw,4.6rem)]">
                <h2>{plan.name}</h2>
                <span aria-hidden className="flex-[1_1_24px] border-b-4 border-dotted border-ink" />
                <span>{plan.price}</span>
              </div>
              <div className="mt-4 grid gap-x-12 gap-y-6 text-lg leading-normal md:grid-cols-[1fr_1.6fr]">
                <div>
                  <p className="font-bold">{plan.for}</p>
                  <p>
                    {plan.period}
                    {plan.yearly ? `, ${p.yearlyPrefix} ${plan.yearly} ${p.yearlySuffix}` : ""}
                  </p>
                  <Link href="#enquiry" className={`mt-5 ${plan.featured ? "btn-primary" : "btn-ink"}`}>{p.cta}</Link>
                </div>
                <ul className="gap-x-10 lg:columns-2">
                  {plan.features.map((f) => (
                    <li key={f} className="flex break-inside-avoid gap-2.5 pb-2.5"><Check className="mt-1 h-5 w-5 shrink-0" aria-hidden />{f}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <div className="shell grid gap-x-10 gap-y-10 py-20 lg:grid-cols-3">
        <div className="border-t-[3px] border-ink pt-4">
          <h2 className="h-item">{p.setupTitle}</h2>
          <p className="mt-2 leading-7 text-slate-600">{p.setupText}</p>
        </div>
        <div className="border-t-[3px] border-ink pt-4">
          <h2 className="h-item">{p.includedTitle}</h2>
          <ul className="mt-3 space-y-2 leading-normal text-slate-600">
            {p.included.map((x) => (
              <li key={x} className="flex gap-2.5"><Check className="mt-1 h-4 w-4 shrink-0 text-wa-600" aria-hidden />{x}</li>
            ))}
          </ul>
        </div>
        <div className="border-t-[3px] border-ink pt-4">
          <h2 className="h-item">{p.notYetTitle}</h2>
          <ul className="mt-3 space-y-2 leading-normal text-slate-600">
            {p.notYet.map((x) => (
              <li key={x} className="flex gap-2.5"><Minus className="mt-1 h-4 w-4 shrink-0 text-slate-400" aria-hidden />{x}</li>
            ))}
          </ul>
        </div>
      </div>
      <p className="shell pb-16 text-slate-500">
        <Link href={localePath(lang, "/compare")} className="font-semibold text-brand-700 hover:underline">{p.compareLink}</Link>
        <span className="mx-3" aria-hidden>·</span>
        {p.refundPrefix} <Link href="/refund-policy" className="underline">{p.refundLink}</Link>.
      </p>
      <EnquirySection lang={lang} title={t.home.ctaTitle} text={t.home.ctaText} />
    </>
  );
}

function CompareCell({ value, labels }: { value: string; labels: { yes: string; no: string; partial: string; rare: string } }) {
  if (value === "yes") return <span className="inline-flex items-center gap-1.5 font-medium text-wa-700"><Check className="h-4 w-4" aria-hidden />{labels.yes}</span>;
  if (value === "partial") return <span className="inline-flex items-center gap-1.5 text-amber-700"><Minus className="h-4 w-4" aria-hidden />{labels.partial}</span>;
  if (value === "rare") return <span className="inline-flex items-center gap-1.5 text-slate-500"><Minus className="h-4 w-4" aria-hidden />{labels.rare}</span>;
  return <span className="inline-flex items-center gap-1.5 text-slate-500"><X className="h-4 w-4" aria-hidden />{labels.no}</span>;
}

export function CompareView({ lang }: { lang: Lang }) {
  const t = getDict(lang);
  const c = t.compare;
  const cols = ["salon", "whatsapp", "billing", "us"] as const;
  return (
    <>
      <PageHero eyebrow={c.eyebrow} title={c.title} intro={c.intro} />
      <div className="shell py-16">
        <div className="overflow-x-auto rounded border-2 border-ink">
          <table className="w-full min-w-[46rem] border-collapse text-left">
            <thead>
              <tr className="bg-slate-50 text-slate-700">
                <th scope="col" className="w-[34%] px-5 py-4 font-semibold">{c.feature}</th>
                {cols.map((k) => (
                  <th key={k} scope="col" className={`px-4 py-4 font-semibold ${k === "us" ? "bg-brand-600 text-white" : ""}`}>{c.columns[k]}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {c.rows.map((r) => (
                <tr key={r.feature}>
                  <th scope="row" className="px-5 py-4 align-top font-medium text-slate-900">
                    {r.feature}
                    {r.note ? <span className="mt-1 block text-xs font-normal leading-5 text-slate-500">{r.note}</span> : null}
                  </th>
                  {cols.map((k) => (
                    <td key={k} className={`px-4 py-4 align-top ${k === "us" ? "bg-brand-50/60" : ""}`}>
                      <CompareCell value={r[k]} labels={c.legend} />
                    </td>
                  ))}
                </tr>
              ))}
              <tr className="bg-slate-50">
                <th scope="row" className="px-5 py-4 align-top font-semibold text-slate-900">{c.priceRow.feature}</th>
                {cols.map((k) => (
                  <td key={k} className={`px-4 py-4 align-top font-medium ${k === "us" ? "bg-brand-100 text-brand-900" : "text-slate-700"}`}>{c.priceRow[k]}</td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-sm text-slate-500">{c.footnote}</p>

        <h2 className="h-section mt-20">{c.summaryTitle}</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {c.summary.map((s, i) => (
            <div key={s.title} className={`p-7 ${i === 0 ? "bg-wa-200" : "bg-pink"}`}>
              <h3 className="h-item">{s.title}</h3>
              <p className="mt-2 text-lg leading-normal">{s.text}</p>
            </div>
          ))}
        </div>
        <Link href={localePath(lang, "/pricing")} className="link-arrow mt-8">
          {t.common.seePricing}
        </Link>
      </div>
      <EnquirySection lang={lang} title={t.home.ctaTitle} text={t.home.ctaText} />
    </>
  );
}

export function AboutView({ lang }: { lang: Lang }) {
  const t = getDict(lang);
  const a = t.about;
  return (
    <>
      <PageHero eyebrow={a.metaTitle} title={`${business.brandName}`} />
      <div className="shell grid gap-12 py-16 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
        <div className="prose-legal">
          <p>
            {business.brandName} {a.p1Start} <strong>{business.legalName}</strong>, {a.p1End} ({a.udyam} {business.udyamNumber}).
          </p>
          <p>{a.p2}</p>
          <p>{a.p3}</p>
          <h2>{a.whatWeDo}</h2>
          <ul>
            {a.whatWeDoItems.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
        <div className="min-w-0">
          <ProductScreen name="inbox" sampleLabel={t.common.sampleData} />
        </div>
      </div>
      <div className="shell max-w-3xl pb-20">
        <div className="prose-legal">
          <h2>{a.companyDetails}</h2>
          <table>
            <tbody>
              <tr><th>{a.legalName}</th><td>{business.legalName}</td></tr>
              <tr><th>{a.orgType}</th><td>{business.organisationType}</td></tr>
              <tr><th>{a.udyam}</th><td>{business.udyamNumber}</td></tr>
              <tr><th>{a.address}</th><td>{formatAddress()}</td></tr>
              <tr><th>{a.phone}</th><td>{business.phone}</td></tr>
              <tr><th>{a.email}</th><td><a href={`mailto:${business.supportEmail}`}>{business.supportEmail}</a></td></tr>
              <tr><th>{a.website}</th><td>{business.siteUrl}</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

export function ContactView({ lang }: { lang: Lang }) {
  const t = getDict(lang);
  const c = t.contact;
  const digits = business.phone.replace(/\D/g, "");
  const waLink = `https://wa.me/${digits}?text=${encodeURIComponent("Hi SiyaConnect, I would like a demo.")}`;
  const channels = [
    { href: waLink, icon: MessageCircle, title: c.whatsapp, text: business.phone, external: true, tone: "bg-wa-200 text-ink" },
    { href: `tel:${business.phone.replace(/\s/g, "")}`, icon: Phone, title: c.call, text: business.phone, external: false, tone: "bg-pink text-ink" },
    { href: `mailto:${business.supportEmail}?subject=${encodeURIComponent("SiyaConnect demo")}`, icon: Mail, title: c.emailUs, text: business.supportEmail, external: false, tone: "bg-pink text-ink" },
  ];
  return (
    <>
      <PageHero eyebrow={c.eyebrow} title={c.title} intro={c.intro} />
      <div className="shell grid gap-10 py-16 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
        <section id="enquiry" className="card sm:p-8">
          <h2 className="h-block">{c.formTitle}</h2>
          <p className="mb-6 mt-2 leading-7 text-slate-600">{c.formIntro}</p>
          <EnquiryForm labels={t.form} problems={t.solutions.map((s) => s.title)} />
        </section>
        <div className="space-y-4">
          {channels.map((ch) => (
            <a key={ch.title} href={ch.href} {...(ch.external ? { target: "_blank", rel: "noreferrer" } : {})} className="card flex items-center gap-4 transition-colors hover:bg-brand-100">
              <span className={`grid h-11 w-11 shrink-0 place-items-center rounded ${ch.tone}`}>
                <ch.icon className="h-5 w-5" aria-hidden />
              </span>
              <span className="min-w-0">
                <span className="block font-semibold text-slate-900">{ch.title}</span>
                <span className="block truncate text-sm text-slate-600">{ch.text}</span>
              </span>
            </a>
          ))}
          <div className="card space-y-3 text-sm">
            <div>
              <h2 className="text-base font-semibold text-slate-900">{business.legalName}</h2>
              <p className="text-slate-500">{t.footer.udyam} {business.udyamNumber}</p>
            </div>
            <p className="flex gap-3 text-slate-700"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" aria-hidden />{formatAddress()}</p>
            <p className="flex gap-3 text-slate-700"><Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" aria-hidden />{business.businessHours}</p>
          </div>
          <div className="card text-sm text-slate-600">
            <h2 className="text-base font-semibold text-slate-900">{c.grievance}</h2>
            <p className="mt-2">{business.grievanceOfficer.name}</p>
            <p><a href={`mailto:${business.grievanceOfficer.email}`} className="underline">{business.grievanceOfficer.email}</a></p>
            <p className="mt-3">{c.privacyNoteStart} <Link href="/data-deletion" className="underline">{c.privacyNoteLink}</Link> {c.privacyNoteEnd}</p>
          </div>
        </div>
      </div>
    </>
  );
}
