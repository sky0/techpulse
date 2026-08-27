"use client";

import { SearchBar } from "@/components/SearchBar";
import { CategoryFilter } from "@/components/CategoryPill";
import { ArticleCard } from "@/components/ArticleCard";
import { WhoToFollow } from "@/components/WhoToFollow";
import { useStore } from "@/lib/store";

export default function ExplorePage() {
  const { publishedArticles } = useStore();

  return (
    <div className="mx-auto grid max-w-6xl gap-12 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_280px]">
      <div>
        <div className="max-w-2xl">
          <h1 className="text-3xl font-bold tracking-tight text-stone-900 dark:text-stone-100 sm:text-4xl">
            Explore
          </h1>
          <p className="mt-4 text-lg text-stone-600 dark:text-stone-400">
            Search our library of technical articles or browse by topic.
          </p>
        </div>

        <div className="mt-8 max-w-2xl">
          <SearchBar />
        </div>

        <div className="mt-10">
          <CategoryFilter />
        </div>

        <div className="mt-10">
          <h2 className="text-lg font-semibold text-stone-900 dark:text-stone-100 mb-6">
            All articles
          </h2>
          <div className="grid gap-8 sm:grid-cols-2">
            {publishedArticles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </div>
      </div>
      <WhoToFollow />
    </div>
  );
}
