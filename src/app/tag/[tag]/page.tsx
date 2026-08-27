import type { Metadata } from "next";
import { articles } from "@/data/articles";
import { TagArticles } from "@/components/TagArticles";

interface TagPageProps {
  params: Promise<{ tag: string }>;
}

export function generateStaticParams() {
  const tags = Array.from(new Set(articles.flatMap((a) => a.tags)));
  return tags.map((tag) => ({ tag }));
}

export async function generateMetadata({ params }: TagPageProps): Promise<Metadata> {
  const { tag } = await params;
  const decoded = decodeURIComponent(tag);
  return { title: `#${decoded}` };
}

export default async function TagPage({ params }: TagPageProps) {
  const { tag } = await params;
  return <TagArticles tag={tag} />;
}
