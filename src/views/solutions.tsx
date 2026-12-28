import Link from "next/link";
import { getDict, type Audience, type Solution } from "@/content";
import { EnquirySection } from "@/components/enquiry-section";
import { PageHero } from "@/components/page-hero";
import { ProductScreen } from "@/components/showcase/screens";
import { localePath, type Lang } from "@/i18n/config";

export function findSolution(lang: Lang, slug: string): Solution | undefined {
  return getDict(lang).solutions.find((s) => s.slug === slug);
}

export function findAudience(lang: Lang, slug: string): Audience | undefined {
  return getDict(lang).audiences.find((a) => a.slug === slug);
}

function SolutionLinks({ lang, items }: { lang: Lang; items: Solution[] }) {
  return (
    <ul>
      {items.map((s) => (
        <li key={s.slug} className="border-t-[3px] border-ink">
          <Link href={localePath(lang, `/solutions/${s.slug}`)} className="group grid gap-x-12 gap-y-2 py-6 md:grid-cols-[1.4fr_1fr]">
            <span className="h-block group-hover:text-brand-600">{s.title}</span>
            <span className="text-lg leading-normal text-slate-600">{s.short}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function SolutionsIndexView({ lang }: { lang: Lang }) {
  const t = getDict(lang);
  const p = t.solutionsPage;
  return (
    <>
      <PageHero eyebrow={p.eyebrow} title={p.title} intro={p.intro} />
      <section className="shell py-16">
        <SolutionLinks lang={lang} items={t.solutions} />
      </section>
      <section className="shell pb-20">
        <h2 className="h-block">{p.forHeading}</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {t.audiences.map((a) => (
            <Link key={a.slug} href={localePath(lang, `/for/${a.slug}`)} className="bg-pink p-7 hover:bg-brand-100">
              <h3 className="h-block">{a.title}</h3>
              <p className="mt-3 text-lg leading-normal">{a.short}</p>
            </Link>
          ))}
        </div>
      </section>
      <EnquirySection lang={lang} title={p.enquiryTitle} text={p.enquiryText} />
    </>
  );
}

export function SolutionView({ lang, solution }: { lang: Lang; solution: Solution }) {
  const t = getDict(lang);
  const p = t.solutionsPage;
  const others = t.solutions.filter((s) => s.slug !== solution.slug);
  return (
    <>
      <PageHero eyebrow={p.eyebrow} title={solution.title} intro={solution.intro}>
        <Link href="#enquiry" className="btn-pink btn-lg mt-8">
          {t.common.bookDemo}
        </Link>
      </PageHero>

      <section className="shell grid gap-12 py-16 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="h-block">{p.problemHeading}</h2>
          <ul className="mt-6 space-y-4">
            {solution.pains.map((x) => (
              <li key={x} className="border-t border-slate-200 pt-4 text-xl leading-normal">
                {x}
              </li>
            ))}
          </ul>
        </div>
        <div className="min-w-0">
          <ProductScreen name={solution.screen as keyof typeof t.showcase} sampleLabel={t.common.sampleData} />
          <p className="mt-3 text-slate-500">{t.showcase[solution.screen as keyof typeof t.showcase].caption}</p>
        </div>
      </section>

      <section className="bg-brand-100 py-20">
        <div className="shell">
          <h2 className="h-section">{p.solutionHeading}</h2>
          <ol className="mt-10 grid gap-x-12 gap-y-8 md:grid-cols-2">
            {solution.steps.map((s, i) => (
              <li key={s.title} className="flex gap-5 border-t-[3px] border-ink pt-5">
                <span aria-hidden className="display w-9 shrink-0 text-[3.5rem] text-brand-600">{i + 1}</span>
                <div>
                  <h3 className="h-item">{s.title}</h3>
                  <p className="mt-2 text-lg leading-normal text-slate-600">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-14 bg-pink p-7 sm:p-10">
            <h3 className="text-lg font-semibold">{p.resultHeading}</h3>
            <p className="h-block mt-3 max-w-4xl">{solution.result}</p>
          </div>
        </div>
      </section>

      <EnquirySection lang={lang} title={p.enquiryTitle} text={p.enquiryText} defaultProblem={solution.title} />

      <section className="shell py-16">
        <h2 className="h-block">{p.otherHeading}</h2>
        <div className="mt-6">
          <SolutionLinks lang={lang} items={others} />
        </div>
      </section>
    </>
  );
}

export function AudienceView({ lang, audience }: { lang: Lang; audience: Audience }) {
  const t = getDict(lang);
  const a = t.audiencePage;
  const related = audience.solutionSlugs.map((slug) => t.solutions.find((s) => s.slug === slug)).filter((s): s is Solution => Boolean(s));
  return (
    <>
      <PageHero eyebrow={a.eyebrow} title={audience.title} intro={audience.intro}>
        <Link href="#enquiry" className="btn-pink btn-lg mt-8">
          {t.common.bookDemo}
        </Link>
      </PageHero>
      <section className="shell py-16">
        <h2 className="h-section">{a.pointsHeading}</h2>
        <ul className="mt-10 grid gap-x-12 gap-y-8 md:grid-cols-2">
          {audience.points.map((x) => (
            <li key={x.title} className="border-t-[3px] border-ink pt-5">
              <h3 className="h-item">{x.title}</h3>
              <p className="mt-2 text-lg leading-normal text-slate-600">{x.text}</p>
            </li>
          ))}
        </ul>
      </section>
      <section className="shell pb-16">
        <h2 className="h-block">{a.solutionsHeading}</h2>
        <div className="mt-6">
          <SolutionLinks lang={lang} items={related} />
        </div>
      </section>
      <EnquirySection lang={lang} title={t.solutionsPage.enquiryTitle} text={t.solutionsPage.enquiryText} />
    </>
  );
}
