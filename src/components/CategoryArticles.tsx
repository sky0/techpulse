"use client";

import { ArticleCard } from "@/components/ArticleCard";
import { CategoryFilter } from "@/components/CategoryPill";
import { FollowTopicButton } from "@/components/FollowButton";
import { useStore } from "@/lib/store";
import type { Category } from "@/types";
import { CATEGORY_LABELS } from "@/types";

export function CategoryArticles({ category }: { category: Category }) {
  const { publishedArticles } = useStore();
  const categoryArticles = publishedArticles.filter((a) => a.category === category);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="flex max-w-2xl flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-stone-900 dark:text-stone-100 sm:text-4xl">
            {CATEGORY_LABELS[category]}
          </h1>
          <p className="mt-4 text-lg text-stone-600 dark:text-stone-400">
            Deep dives, tutorials, and opinions from practitioners working in{" "}
            {CATEGORY_LABELS[category].toLowerCase()}.
          </p>
        </div>
        <FollowTopicButton topic={category} />
      </div>

      <div className="mt-8">
        <CategoryFilter activeCategory={category} />
      </div>

      {categoryArticles.length === 0 ? (
        <p className="mt-12 text-center text-stone-500">No articles in this category yet.</p>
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
