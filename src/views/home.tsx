import type { ReactNode } from "react";
import Link from "next/link";
import { business } from "@/config/business";
import { customerStory } from "@/config/proof";
import { getDict } from "@/content";
import { Bubble, Comb, HairStrands, TornEdge } from "@/components/art";
import { CustomerStory } from "@/components/customer-story";
import { HelloForm } from "@/components/hello-form";
import { localePath, type Lang } from "@/i18n/config";
import { jsonLd } from "@/lib/seo";

/* Sample figures used in the drawings below. They match the product screens in components/showcase. */
const billItems = [
  ["Hair patch (French lace)", "1", "₹8,500"],
  ["Fitting and styling", "1", "₹1,200"],
  ["Patch shampoo 200 ml", "2", "₹700"],
];
const adRows = [
  { name: "Hair patch offer", leads: "96", visited: "31", spend: "₹22,000", billed: "₹1,84,500", share: 100 },
  { name: "Bridal makeup", leads: "35", visited: "9", spend: "₹9,000", billed: "₹54,000", share: 29.3 },
  { name: "Wig servicing", leads: "42", visited: "19", spend: "₹6,500", billed: "₹38,000", share: 20.6 },
];
const attendance = [
  ["Sunil", "PPPPPPHPPA"],
  ["Meena", "PPPHPPPPPD"],
  ["Arjun", "PPPPPAHPPP"],
  ["Kavita", "PHPPPPPPPP"],
];
const dayStyle: Record<string, string> = {
  P: "bg-white text-ink",
  H: "bg-brand-600 text-white",
  A: "bg-ink text-white",
  D: "bg-pink text-ink",
};

/** A separate slip next to the bill: the app counts the bill in the ad report, it prints nothing on the bill. */
function AdReportLabel({ title, note }: { title: string; note: string }) {
  return (
    <div className="mb-6 w-fit -rotate-[3deg] rounded border-2 border-ink bg-white px-5 pb-3.5 pt-3 text-ink xl:absolute xl:-left-[185px] xl:bottom-10 xl:mb-0 xl:w-[200px]">
      <p className="text-sm font-semibold text-brand-700">{title}</p>
      <p className="display mt-1 text-[32px]">Hair patch offer</p>
      <p className="mt-1.5 text-sm leading-snug">{note}</p>
    </div>
  );
}

function Bill({ sampleLabel }: { sampleLabel: string }) {
  const cell = "border-t border-dashed border-[#b0667c] py-2";
  return (
    <figure className="relative -mb-18 w-full max-w-[390px] rotate-[2.5deg] text-ink">
      <div className="bg-pink px-6 pb-5 pt-6 leading-snug">
        <div className="flex items-baseline justify-between gap-3">
          <span className="display text-[40px]">Bill</span>
          <span className="text-sm">{sampleLabel}</span>
        </div>
        <p className="mb-3 mt-2.5 font-semibold">Rahul S. · 98••• ••210</p>
        <table className="w-full tabular-nums">
          <thead className="text-sm">
            <tr>
              <th scope="col" className="pb-1.5 text-left font-medium">Item</th>
              <th scope="col" className="pb-1.5 text-right font-medium">Qty</th>
              <th scope="col" className="pb-1.5 text-right font-medium">Amount</th>
            </tr>
          </thead>
          <tbody>
            {billItems.map(([item, qty, amount]) => (
              <tr key={item}>
                <th scope="row" className={`${cell} text-left font-medium`}>{item}</th>
                <td className={`${cell} text-right`}>{qty}</td>
                <td className={`${cell} text-right`}>{amount}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <th scope="row" colSpan={2} className={`${cell} text-left font-medium`}>Discount</th>
              <td className={`${cell} text-right`}>− ₹400</td>
            </tr>
            <tr className="text-[28px]">
              <th scope="row" colSpan={2} className="border-t-2 border-ink py-2 text-left font-extrabold">Total</th>
              <td className="border-t-2 border-ink py-2 text-right font-extrabold">₹10,000</td>
            </tr>
          </tfoot>
        </table>
      </div>
      <TornEdge id="torn-bill" />
    </figure>
  );
}

function Step({ offset, art, title, text }: { offset: string; art: ReactNode; title: string; text: string }) {
  return (
    <li className={`flex flex-col gap-5 ${offset}`}>
      <div className="flex flex-col justify-end lg:min-h-[290px]">{art}</div>
      <div>
        <h3 className="h-item">{title}</h3>
        <p className="mt-2 text-lg leading-normal text-slate-600">{text}</p>
      </div>
    </li>
  );
}

function ShopItem({ art, title, text }: { art: ReactNode; title: string; text: string }) {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col justify-end md:min-h-[170px]">{art}</div>
      <div className="border-t-[3px] border-ink pt-4">
        <h3 className="h-item">{title}</h3>
        <p className="mt-2 text-lg leading-normal">{text}</p>
      </div>
    </div>
  );
}

function StockLine({ count, name, note }: { count: number; name: string; note: string }) {
  return (
    <div className="flex items-baseline gap-4">
      <span className="display w-12 text-[62px] text-brand-600">{count}</span>
      <span className="text-lg leading-snug">
        <strong>{name}</strong>
        <br />
        {note}
      </span>
    </div>
  );
}

export function HomeView({ lang }: { lang: Lang }) {
  const t = getDict(lang);
  const h = t.home;
  const to = (p: string) => localePath(lang, p);

  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: business.brandName,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      description: h.metaDescription,
      url: business.siteUrl,
      offers: { "@type": "Offer", price: "999", priceCurrency: "INR" },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: h.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ];

  const stepArt = [
    <div key="ad" className="rounded bg-ink p-5 text-white">
      <Comb />
      <p className="display mb-3 mt-3.5 text-[32px]">Hair patch offer</p>
      <p className="rounded bg-white p-2 text-center font-semibold text-ink">Send message</p>
    </div>,
    <div key="chat" className="flex flex-col gap-2">
      <Bubble>{h.story.chat[0]}</Bubble>
      <Bubble mine>{h.story.chat[1]}</Bubble>
      <Bubble>{h.story.chat[2]}</Bubble>
    </div>,
    <div key="call" className="rounded border-2 border-brand-600 px-5 py-4">
      <p className="font-semibold text-brand-700">{h.story.callsPage}</p>
      <p className="mt-3 text-[22px] font-bold leading-tight">Rahul S.</p>
      <p className="text-slate-600">Ad: Hair patch offer</p>
      <p className="display mt-4 text-balance border-t-2 border-brand-100 pt-3.5 text-[40px] text-brand-600">{h.story.coming}</p>
    </div>,
    <div key="bill">
      <div className="bg-pink p-5">
        <p className="font-semibold">Rahul S. · {h.story.visited}</p>
        <p className="display mb-1.5 mt-3.5 text-[66px]">₹10,000</p>
        <p className="leading-snug">
          {h.story.countedFor} <strong>Hair patch offer</strong>
        </p>
      </div>
      <TornEdge id="torn-stub" />
    </div>,
  ];
  const stepOffsets = ["", "lg:mt-9", "lg:mt-18", "lg:mt-27"];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(structuredData)} />

      {/* Hero: the headline asks, the bill answers */}
      <section className="relative z-10 bg-brand-600 text-white">
        <HairStrands />
        <div className="shell relative flex flex-wrap items-end justify-between gap-12 pt-10 lg:flex-nowrap lg:pt-16">
          <div className="lg:pb-16">
            <p className="mb-5 text-lg font-semibold">{h.badge}</p>
            <h1 className="display-xl text-[clamp(4.5rem,13vw,10.5rem)]">{h.title}</h1>
            <p className="mt-8 max-w-[540px] text-xl leading-normal">{h.intro}</p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link href="#enquiry" className="btn-pink btn-lg">{t.common.bookDemo}</Link>
              <Link href="#story" className="py-3 text-lg font-semibold underline underline-offset-4">{t.common.readMore}</Link>
            </div>
          </div>
          <div className="relative w-full max-w-[390px]">
            <AdReportLabel title={h.adReport} note={h.adReportNote} />
            <Bill sampleLabel={t.common.sampleData} />
          </div>
        </div>
      </section>

      {/* One customer, from ad to bill */}
      <section id="story" className="shell pb-24 pt-36">
        <h2 className="h-section max-w-4xl">{h.story.title}</h2>
        <ol className="mt-12 grid items-start gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {h.story.steps.map((s, i) => (
            <Step key={s.title} offset={stepOffsets[i]} art={stepArt[i]} title={s.title} text={s.text} />
          ))}
        </ol>
        <Link href={to("/how-it-works")} className="link-arrow mt-12">{t.common.readMore}</Link>
      </section>

      {/* Problems: one opens at a time, each links to its solution page */}
      <section className="bg-ink py-24 text-white">
        <div className="shell">
          <h2 className="h-section text-pink">{h.problemsTitle}</h2>
          <p className="mb-10 mt-4 text-xl">{h.problemsIntro}</p>
          {t.solutions.map((s, i) => (
            <details key={s.slug} name="problem" open={i === 1} className="group border-t border-[#4a5a8c]">
              <summary className="display flex cursor-pointer list-none items-center justify-between gap-5 py-4 text-[clamp(1.75rem,3.8vw,2.9rem)] hover:text-pink group-open:text-pink [&::-webkit-details-marker]:hidden">
                {s.title}
                <span aria-hidden className="font-normal transition-transform group-open:rotate-45">+</span>
              </summary>
              <div className="grid gap-x-12 gap-y-3 pb-8 pt-1 text-xl leading-normal md:grid-cols-2">
                <p className="font-semibold">{s.short}</p>
                <div>
                  <p className="text-[#cfdaf7]">{s.result}</p>
                  <Link href={to(`/solutions/${s.slug}`)} className="mt-3 inline-block py-1 font-semibold text-pink underline underline-offset-4">{h.problemLink}</Link>
                </div>
              </div>
            </details>
          ))}
        </div>
      </section>

      {/* Ad report */}
      <section className="shell py-24">
        <h2 className="h-section max-w-5xl">
          <span className="text-brand-600">₹22,000</span> {h.report.spent} <span className="text-brand-600">₹1,84,500</span> {h.report.billed}
        </h2>
        <p className="mb-11 mt-5 max-w-2xl text-xl leading-normal text-slate-600">{h.report.text}</p>
        <div className="overflow-x-auto" tabIndex={0} role="region" aria-label={h.report.source}>
          <table className="w-full text-lg sm:min-w-[760px] tabular-nums">
            <thead className="text-base text-slate-600">
              <tr>
                <th scope="col" className="pb-2.5 sm:w-[24%] text-left font-medium">{h.report.source}</th>
                <th scope="col" className="hidden w-[9%] pb-2.5 text-right font-medium sm:table-cell">{h.report.leads}</th>
                <th scope="col" className="hidden w-[10%] pb-2.5 text-right font-medium sm:table-cell">{h.report.visited}</th>
                <th scope="col" className="pb-2.5 sm:w-[13%] text-right font-medium">{h.report.spend}</th>
                <th scope="col" className="pb-2.5 pl-4 text-right font-medium sm:w-[44%] sm:pl-8 sm:text-left">{h.report.amount}</th>
              </tr>
            </thead>
            <tbody>
              {adRows.map((r, i) => (
                <tr key={r.name} className={`border-t border-slate-200 ${i === 0 ? "font-bold" : ""}`}>
                  <th scope="row" className={`py-3.5 text-left ${i === 0 ? "font-extrabold" : "font-semibold"}`}>{r.name}</th>
                  <td className="hidden py-3.5 text-right sm:table-cell">{r.leads}</td>
                  <td className="hidden py-3.5 text-right sm:table-cell">{r.visited}</td>
                  <td className="py-3.5 text-right">{r.spend}</td>
                  <td className="py-3.5 pl-4 sm:pl-8">
                    <div className="flex items-center justify-end gap-3 sm:justify-start">
                      <span aria-hidden className={`hidden h-6.5 sm:block ${i === 0 ? "bg-brand-600" : "bg-brand-200"}`} style={{ width: `${r.share * 0.7}%` }} />
                      {r.billed}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-slate-500">{h.report.sample}</p>
      </section>

      {/* The rest of the shop */}
      <section className="bg-brand-100 py-24">
        <div className="shell">
          <h2 className="h-section max-w-4xl">{h.shop.title}</h2>
          <div className="mt-12 grid gap-x-10 gap-y-14 md:grid-cols-3">
            <ShopItem
              title={h.shop.stock.title}
              text={h.shop.stock.text}
              art={
                <div className="flex flex-col gap-3">
                  <StockLine count={0} name="Patch glue 30 ml" note={h.shop.stock.out} />
                  <StockLine count={2} name="Hair patch (French lace)" note={h.shop.stock.low} />
                </div>
              }
            />
            <ShopItem
              title={h.shop.staff.title}
              text={h.shop.staff.text}
              art={
                <div aria-hidden className="flex flex-col gap-2">
                  {attendance.map(([name, days]) => (
                    <div key={name} className="flex items-center gap-2.5">
                      <span className="w-14 font-semibold">{name}</span>
                      <span className="grid flex-1 grid-cols-10 gap-[3px]">
                        {days.split("").map((d, i) => (
                          <span key={i} className={`text-center text-sm font-bold leading-[26px] ${dayStyle[d]}`}>{d === "D" ? "½" : d}</span>
                        ))}
                      </span>
                    </div>
                  ))}
                </div>
              }
            />
            <ShopItem
              title={h.shop.due.title}
              text={h.shop.due.text}
              art={
                <div className="flex flex-col gap-2.5">
                  <p className="display text-[62px]">
                    ₹2,000 <span className="text-[32px]">{h.shop.due.label}</span>
                  </p>
                  <Bubble mine>{h.shop.due.message}</Bubble>
                </div>
              }
            />
          </div>
          <Link href={to("/features")} className="link-arrow mt-12">{t.common.seeFeatures}</Link>
          <div className="mt-20 grid gap-10 md:grid-cols-2">
            {t.audiences.map((a) => (
              <div key={a.slug}>
                <h3 className="display text-[clamp(2.1rem,4vw,3rem)]">
                  <Link href={to(`/for/${a.slug}`)} className="underline decoration-[3px] underline-offset-[6px] hover:text-brand-700">{a.title}</Link>
                </h3>
                <p className="mt-3 max-w-md text-lg leading-normal">{a.short}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CustomerStory lang={lang} title={h.customerStoryTitle} story={customerStory} />

      {/* Prices, like the rate list on a salon wall */}
      <section className="bg-pink py-24">
        <div className="shell">
          <h2 className="h-section">{h.ratesTitle}</h2>
          <ul className="mt-10">
            {t.pricing.plans.map((p) => (
              <li key={p.key} className="border-t-[3px] border-ink pb-8 pt-5">
                <div className="display flex flex-wrap items-baseline gap-x-4 gap-y-1 text-[clamp(2.6rem,6vw,4.6rem)]">
                  <h3>{p.name}</h3>
                  <span aria-hidden className="flex-[1_1_24px] border-b-4 border-dotted border-ink" />
                  <span>{p.price}</span>
                </div>
                <div className="mt-3.5 grid gap-x-12 gap-y-2.5 text-lg leading-normal md:grid-cols-2">
                  <p>
                    <strong>{p.for}</strong>
                    <br />
                    {p.period}
                    {p.yearly ? `, ${t.pricing.yearlyPrefix} ${p.yearly} ${t.pricing.yearlySuffix}` : ""}
                  </p>
                  <p>{p.summary}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="border-t-[3px] border-ink pt-5 text-lg leading-normal">
            <p className="max-w-4xl">
              <strong>{t.pricing.setupTitle}:</strong> {t.pricing.setupText} {t.pricing.intro}
            </p>
          </div>
          <Link href={to("/pricing")} className="link-arrow mt-6">{t.common.seePricing}</Link>
        </div>
      </section>

      {/* FAQ */}
      <section className="shell grid gap-x-16 gap-y-10 py-24 lg:grid-cols-[1fr_2fr]">
        <h2 className="h-section">{h.faqTitle}</h2>
        <div>
          {h.faqs.map((f) => (
            <details key={f.q} className="group border-t border-slate-200">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-4 text-[22px] font-bold leading-snug [&::-webkit-details-marker]:hidden">
                {f.q}
                <span aria-hidden className="font-normal transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="max-w-2xl pb-6 text-lg leading-normal text-slate-600">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section id="enquiry" className="bg-brand-600 py-24 text-white">
        <HelloForm title={h.hello.title} labels={t.form} text={h.hello} />
      </section>
    </>
  );
}
