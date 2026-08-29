"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { ArticleCard } from "@/components/ArticleCard";
import { useStore } from "@/lib/store";

export default function HistoryPage() {
  const { user, ready, readingHistory, publishedArticles } = useStore();
  const router = useRouter();

  useEffect(() => {
    if (ready && !user) router.replace("/signin?next=/history");
  }, [ready, user, router]);

  if (!user) return null;

  const items = readingHistory
    .map((id) => publishedArticles.find((a) => a.id === id))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-bold">Reading history</h1>
      <p className="mt-2 text-stone-500">Stories you have opened while signed in.</p>
      <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {items.length === 0 && (
          <p className="col-span-full py-12 text-center text-stone-500">
            Open a story to start your history.
          </p>
        )}
        {items.map((article) => (
          <ArticleCard key={article.id} article={article} />
        ))}
      </div>
    </div>
  );
}
