import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDict } from "@/content";
import { pageMetadata } from "@/lib/seo";
import { AudienceView, findAudience } from "@/views/solutions";

export function generateStaticParams() {
  return getDict("en").audiences.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/for/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const a = findAudience("en", slug);
  return a ? pageMetadata("en", `/for/${a.slug}`, a.title, a.short) : {};
}

export default async function Page({ params }: PageProps<"/for/[slug]">) {
  const { slug } = await params;
  const a = findAudience("en", slug);
  if (!a) notFound();
  return <AudienceView lang="en" audience={a} />;
}
