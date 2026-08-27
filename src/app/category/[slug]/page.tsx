import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CategoryArticles } from "@/components/CategoryArticles";
import type { Category } from "@/types";
import { CATEGORIES, CATEGORY_LABELS } from "@/types";

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return CATEGORIES.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  if (!CATEGORIES.includes(slug as Category)) {
    return { title: "Category not found" };
  }
  return {
    title: CATEGORY_LABELS[slug as Category],
    description: `Articles about ${CATEGORY_LABELS[slug as Category]} on TechPulse.`,
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  if (!CATEGORIES.includes(slug as Category)) notFound();
  return <CategoryArticles category={slug as Category} />;
}
