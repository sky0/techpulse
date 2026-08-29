"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArticleCard } from "@/components/ArticleCard";
import { WhoToFollow } from "@/components/WhoToFollow";
import { useStore } from "@/lib/store";

type Tab = "for-you" | "following" | "featured";

export function HomeFeed({ initialTab }: { initialTab?: Tab }) {
  const {
    user,
    publishedArticles,
    followingAuthors,
    followingTopics,
    followingPublications,
    mutedAuthors,
  } = useStore();
  const [tab, setTab] = useState<Tab>(initialTab ?? (user ? "for-you" : "featured"));

  const visible = useMemo(
    () => publishedArticles.filter((a) => !mutedAuthors.includes(a.authorId)),
    [publishedArticles, mutedAuthors]
  );
  const featured = visible.filter((a) => a.featured);
  const following = visible.filter(
    (a) =>
      followingAuthors.includes(a.authorId) ||
      followingTopics.includes(a.category) ||
      (a.publicationId != null && followingPublications.includes(a.publicationId))
  );
  const forYou = useMemo(() => {
    if (!user) return visible;
    const scored = visible.map((a) => {
      let score = 0;
      if (followingAuthors.includes(a.authorId)) score += 5;
      if (a.publicationId && followingPublications.includes(a.publicationId)) score += 4;
      if (followingTopics.includes(a.category)) score += 3;
      if (a.featured) score += 1;
      return { a, score };
    });
    return scored.sort((x, y) => y.score - x.score || new Date(y.a.publishedAt).getTime() - new Date(x.a.publishedAt).getTime()).map((s) => s.a);
  }, [user, visible, followingAuthors, followingTopics, followingPublications]);

  const items =
    tab === "featured" ? featured : tab === "following" ? following : forYou;

  return (
    <div className="mx-auto grid max-w-6xl gap-12 px-4 py-10 sm:px-6 lg:grid-cols-[1fr_300px]">
      <div>
        <div className="flex gap-6 border-b border-stone-200 dark:border-stone-800">
          {(
            [
              ["for-you", "For you"],
              ["following", "Following"],
              ["featured", "Featured"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`-mb-px border-b-2 pb-3 text-sm ${
                tab === id
                  ? "border-stone-900 font-medium text-stone-900 dark:border-white dark:text-white"
                  : "border-transparent text-stone-500"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {tab === "following" && following.length === 0 && (
          <div className="py-16 text-center">
            <p className="text-stone-600 dark:text-stone-400">
              Follow writers, topics, and publications to build this feed.
            </p>
            <Link href="/explore" className="mt-4 inline-block text-sm font-medium text-green-700">
              Discover writers
            </Link>
          </div>
        )}

        <div className="mt-8 space-y-12">
          {items.slice(0, 2).map((article) => (
            <ArticleCard key={article.id} article={article} featured />
          ))}
        </div>
        <div className="mt-10 grid gap-8 sm:grid-cols-2">
          {items.slice(2).map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      </div>
      <WhoToFollow />
    </div>
  );
}
