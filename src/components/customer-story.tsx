import Image from "next/image";
import type { CustomerStory as Story } from "@/config/proof";
import type { Lang } from "@/i18n/config";

/** One real customer's words. Renders nothing until a story is added in src/config/proof.ts. */
export function CustomerStory({ lang, title, story }: { lang: Lang; title: string; story: Story | null }) {
  if (!story) return null;
  return (
    <section className="shell py-24">
      <h2 className="h-section">{title}</h2>
      <figure className="mt-10 flex flex-col gap-8 border-t-[3px] border-ink pt-8 md:flex-row md:items-start">
        {story.photo ? (
          <Image src={story.photo.src} width={story.photo.width} height={story.photo.height} alt={story.person} className="h-auto w-40 shrink-0 rounded" />
        ) : null}
        <div>
          <blockquote className="h-block max-w-4xl">{story.quote[lang]}</blockquote>
          <figcaption className="mt-5 text-lg">
            <strong>{story.person}</strong>, {story.shop}, {story.city}
          </figcaption>
        </div>
      </figure>
    </section>
  );
}
