"use client";

import { ArticleCard } from "@/components/ArticleCard";
import { useStore } from "@/lib/store";

export default function TrendingPage() {
  const { publishedArticles, clapTotals } = useStore();
  const trending = [...publishedArticles].sort(
    (a, b) => (clapTotals[b.id] ?? 0) - (clapTotals[a.id] ?? 0)
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-bold">Trending</h1>
      <p className="mt-2 text-stone-500">Stories with the most claps right now.</p>
      <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {trending.map((article) => (
          <ArticleCard key={article.id} article={article} />
        ))}
      </div>
    </div>
  );
}
