"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useStore } from "@/lib/store";
import { formatDate } from "@/lib/utils";

export default function StoriesPage() {
  const { user, userArticles, deleteArticle, ready } = useStore();
  const router = useRouter();
  const [tab, setTab] = useState<"published" | "drafts">("drafts");

  useEffect(() => {
    if (ready && !user) router.replace("/signin?next=/me/stories");
  }, [ready, user, router]);

  const mine = userArticles.filter((a) => a.authorId === user?.id);
  const drafts = mine.filter((a) => a.status === "draft");
  const published = mine.filter((a) => a.status !== "draft");
  const list = tab === "drafts" ? drafts : published;

  if (!user) return null;

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Your stories</h1>
        <Link href="/write" className="rounded-full bg-green-700 px-4 py-2 text-sm text-white">
          Write a story
        </Link>
      </div>
      <div className="mt-8 flex gap-6 border-b border-stone-200 dark:border-stone-800">
        {(["drafts", "published"] as const).map((id) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={`-mb-px border-b-2 pb-3 text-sm capitalize ${
              tab === id ? "border-stone-900 font-medium" : "border-transparent text-stone-500"
            }`}
          >
            {id} ({id === "drafts" ? drafts.length : published.length})
          </button>
        ))}
      </div>
      <div className="mt-6 divide-y divide-stone-200 dark:divide-stone-800">
        {list.length === 0 && <p className="py-12 text-center text-stone-500">No {tab} yet.</p>}
        {list.map((a) => (
          <div key={a.id} className="flex items-start justify-between gap-4 py-6">
            <div>
              <Link href={`/article/${a.slug}`} className="font-semibold hover:underline">
                {a.title}
              </Link>
              <p className="mt-1 text-sm text-stone-500 line-clamp-2">{a.excerpt}</p>
              <p className="mt-2 text-xs text-stone-400">{formatDate(a.publishedAt)}</p>
            </div>
            <div className="flex gap-2 shrink-0">
              <Link href={`/write?edit=${a.slug}`} className="text-sm text-green-700">
                Edit
              </Link>
              <button type="button" onClick={() => deleteArticle(a.id)} className="text-sm text-red-600">
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
