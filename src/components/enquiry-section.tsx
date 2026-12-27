import { getDict } from "@/content";
import type { Lang } from "@/i18n/config";
import { EnquiryForm } from "./enquiry-form";

/** The enquiry form inside a titled panel. `id="enquiry"` is the target of every "Book a demo" button. */
export function EnquirySection({ lang, title, text, defaultProblem }: { lang: Lang; title: string; text: string; defaultProblem?: string }) {
  const t = getDict(lang);
  return (
    <section id="enquiry" className="bg-brand-600 py-20 text-white">
      <div className="shell grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <div>
          <h2 className="h-section">{title}</h2>
          <p className="mt-5 text-xl leading-normal">{text}</p>
        </div>
        <div className="rounded bg-white p-6 text-ink sm:p-8">
          <EnquiryForm labels={t.form} problems={t.solutions.map((s) => s.title)} defaultProblem={defaultProblem} />
        </div>
      </div>
    </section>
  );
}
