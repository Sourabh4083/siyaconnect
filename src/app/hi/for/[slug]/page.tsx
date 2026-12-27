import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDict } from "@/content";
import { pageMetadata } from "@/lib/seo";
import { AudienceView, findAudience } from "@/views/solutions";

export function generateStaticParams() {
  return getDict("hi").audiences.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/hi/for/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const a = findAudience("hi", slug);
  return a ? pageMetadata("hi", `/for/${a.slug}`, a.title, a.short) : {};
}

export default async function Page({ params }: PageProps<"/hi/for/[slug]">) {
  const { slug } = await params;
  const a = findAudience("hi", slug);
  if (!a) notFound();
  return <AudienceView lang="hi" audience={a} />;
}
