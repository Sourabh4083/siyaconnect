import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDict } from "@/content";
import { pageMetadata } from "@/lib/seo";
import { SolutionView, findSolution } from "@/views/solutions";

export function generateStaticParams() {
  return getDict("en").solutions.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/solutions/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = findSolution("en", slug);
  return s ? pageMetadata("en", `/solutions/${s.slug}`, s.title, s.short) : {};
}

export default async function Page({ params }: PageProps<"/solutions/[slug]">) {
  const { slug } = await params;
  const s = findSolution("en", slug);
  if (!s) notFound();
  return <SolutionView lang="en" solution={s} />;
}
