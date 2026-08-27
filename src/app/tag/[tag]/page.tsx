"use client";

import { use } from "react";
import { ArticleCard } from "@/components/ArticleCard";
import { useStore } from "@/lib/store";

export default function TagPage({ params }: { params: Promise<{ tag: string }> }) {
  const { tag } = use(params);
  const decoded = decodeURIComponent(tag);
  const { publishedArticles } = useStore();
  const list = publishedArticles.filter((a) =>
    a.tags.some((t) => t.toLowerCase() === decoded.toLowerCase())
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <p className="text-sm text-stone-500">Tagged in</p>
      <h1 className="mt-1 text-3xl font-bold">#{decoded}</h1>
      <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((a) => (
          <ArticleCard key={a.id} article={a} />
        ))}
        {list.length === 0 && <p className="text-stone-500">No stories with this tag yet.</p>}
      </div>
    </div>
  );
}
