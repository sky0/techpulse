import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleCard } from "@/components/ArticleCard";
import { CategoryFilter } from "@/components/CategoryPill";
import { getArticlesByCategory } from "@/data/articles";
import type { Category } from "@/types";
import { CATEGORY_LABELS } from "@/types";

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

const validCategories: Category[] = [
  "ai",
  "frontend",
  "backend",
  "devops",
  "security",
  "mobile",
  "data",
];

export async function generateStaticParams() {
  return validCategories.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  if (!validCategories.includes(slug as Category)) {
    return { title: "Category not found" };
  }
  return {
    title: CATEGORY_LABELS[slug as Category],
    description: `Articles about ${CATEGORY_LABELS[slug as Category]} on TechPulse.`,
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  if (!validCategories.includes(slug as Category)) notFound();

  const category = slug as Category;
  const categoryArticles = getArticlesByCategory(category);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="max-w-2xl">
        <h1 className="text-3xl font-bold tracking-tight text-stone-900 dark:text-stone-100 sm:text-4xl">
          {CATEGORY_LABELS[category]}
        </h1>
        <p className="mt-4 text-lg text-stone-600 dark:text-stone-400">
          Deep dives, tutorials, and opinions from practitioners working in{" "}
          {CATEGORY_LABELS[category].toLowerCase()}.
        </p>
      </div>

      <div className="mt-8">
        <CategoryFilter activeCategory={category} />
      </div>

      {categoryArticles.length === 0 ? (
        <p className="mt-12 text-center text-stone-500">
          No articles in this category yet.
        </p>
      ) : (
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {categoryArticles.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      )}
    </div>
  );
}
