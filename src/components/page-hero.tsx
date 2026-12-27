import type { ReactNode } from "react";
import { HairStrands } from "./art";

export function PageHero({ eyebrow, title, intro, children }: { eyebrow?: string; title: string; intro?: string; children?: ReactNode }) {
  return (
    <section className="relative bg-brand-600 text-white">
      {/* Hidden on phones, where the strands would run behind the intro text. */}
      <div className="max-md:hidden">
        <HairStrands />
      </div>
      <div className="shell relative py-14 sm:py-20">
        {eyebrow ? <p className="mb-4 text-lg font-semibold">{eyebrow}</p> : null}
        <h1 className="display max-w-4xl text-balance text-[clamp(2.75rem,7vw,5.5rem)]">{title}</h1>
        {intro ? <p className="mt-6 max-w-2xl text-pretty text-xl leading-normal">{intro}</p> : null}
        {children}
      </div>
    </section>
  );
}

export function LegalPage({ title, updated, children }: { title: string; updated: string; children: React.ReactNode }) {
  return (
    <>
      <PageHero title={title} intro={`Last updated: ${updated}`} />
      <article className="prose-legal mx-auto max-w-3xl px-5 py-12">{children}</article>
    </>
  );
}
