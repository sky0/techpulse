"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArticleCard } from "@/components/ArticleCard";
import { useStore } from "@/lib/store";

export default function LibraryPage() {
  const { user, bookmarks, lists, createList, publishedArticles, allArticles, highlights, ready } =
    useStore();
  const router = useRouter();
  const [tab, setTab] = useState<"saved" | "lists" | "highlights">("saved");
  const [listName, setListName] = useState("");

  useEffect(() => {
    if (ready && !user) router.replace("/signin?next=/me/library");
  }, [ready, user, router]);

  const saved = allArticles.filter((a) => bookmarks.includes(a.id));

  if (!user) return null;

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-bold">Library</h1>
      <p className="mt-2 text-stone-500">Your reading list, custom lists, and highlights.</p>

      <div className="mt-8 flex gap-6 border-b border-stone-200 dark:border-stone-800">
        {(["saved", "lists", "highlights"] as const).map((id) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={`-mb-px border-b-2 pb-3 text-sm capitalize ${
              tab === id ? "border-stone-900 font-medium" : "border-transparent text-stone-500"
            }`}
          >
            {id}
          </button>
        ))}
      </div>

      {tab === "saved" && (
        <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {saved.length === 0 && (
            <p className="col-span-full py-12 text-center text-stone-500">
              Save stories to read later. Tap the bookmark icon on any story.
            </p>
          )}
          {saved.map((a) => (
            <ArticleCard key={a.id} article={a} />
          ))}
        </div>
      )}

      {tab === "lists" && (
        <div className="mt-8 max-w-xl">
          <form
            className="flex gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              if (!listName.trim()) return;
              createList(listName);
              setListName("");
            }}
          >
            <input
              value={listName}
              onChange={(e) => setListName(e.target.value)}
              placeholder="New list name"
              className="flex-1 rounded-lg border border-stone-200 px-3 py-2 dark:border-stone-700 dark:bg-stone-900"
            />
            <button type="submit" className="rounded-full bg-stone-900 px-4 py-2 text-sm text-white">
              Create
            </button>
          </form>
          <ul className="mt-6 space-y-6">
            {lists.map((list) => (
              <li key={list.id}>
                <h2 className="font-semibold">
                  {list.name}{" "}
                  <span className="text-sm font-normal text-stone-500">
                    ({list.articleIds.length})
                  </span>
                </h2>
                <div className="mt-3 grid gap-4 sm:grid-cols-2">
                  {publishedArticles
                    .filter((a) => list.articleIds.includes(a.id))
                    .map((a) => (
                      <ArticleCard key={a.id} article={a} />
                    ))}
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}

      {tab === "highlights" && (
        <ul className="mt-8 max-w-2xl space-y-6">
          {highlights.length === 0 && (
            <p className="py-12 text-center text-stone-500">
              Select text in a story and tap Highlight.
            </p>
          )}
          {highlights.map((h) => {
            const article = allArticles.find((a) => a.id === h.articleId);
            return (
              <li key={h.id} className="border-l-4 border-yellow-400 pl-4">
                <blockquote className="italic text-stone-800 dark:text-stone-200">{h.text}</blockquote>
                {article && (
                  <a href={`/article/${article.slug}`} className="mt-2 block text-sm text-green-700">
                    {article.title}
                  </a>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
