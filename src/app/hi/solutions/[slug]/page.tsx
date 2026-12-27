import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDict } from "@/content";
import { pageMetadata } from "@/lib/seo";
import { SolutionView, findSolution } from "@/views/solutions";

export function generateStaticParams() {
  return getDict("hi").solutions.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/hi/solutions/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = findSolution("hi", slug);
  return s ? pageMetadata("hi", `/solutions/${s.slug}`, s.title, s.short) : {};
}

export default async function Page({ params }: PageProps<"/hi/solutions/[slug]">) {
  const { slug } = await params;
  const s = findSolution("hi", slug);
  if (!s) notFound();
  return <SolutionView lang="hi" solution={s} />;
}
