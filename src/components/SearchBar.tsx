"use client";

import { useState } from "react";
import Link from "next/link";
import { formatCategory } from "@/lib/utils";
import { CATEGORY_COLORS } from "@/types";
import { useStore } from "@/lib/store";

export function SearchBar({ initialQuery = "" }: { initialQuery?: string }) {
  const [query, setQuery] = useState(initialQuery);
  const { publishedArticles, getAuthor } = useStore();
  const q = query.toLowerCase().trim();
  const results = q
    ? publishedArticles.filter(
        (a) =>
          a.title.toLowerCase().includes(q) ||
          a.excerpt.toLowerCase().includes(q) ||
          a.tags.some((t) => t.toLowerCase().includes(q)) ||
          a.category.toLowerCase().includes(q)
      )
    : [];

  return (
    <div className="relative">
      <div className="relative">
        <svg
          className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-stone-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search articles, tags, topics..."
          className="w-full rounded-2xl border border-stone-200 bg-white py-4 pl-12 pr-4 text-stone-900 placeholder:text-stone-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-100 dark:placeholder:text-stone-500"
        />
      </div>

      {query.trim() && (
        <div className="mt-4 space-y-3">
          {results.length === 0 ? (
            <p className="text-center text-stone-500 py-8">
              No articles found for &ldquo;{query}&rdquo;
            </p>
          ) : (
            <>
              <p className="text-sm text-stone-500">
                {results.length} result{results.length !== 1 ? "s" : ""}
              </p>
              {results.map((article) => {
                const author = getAuthor(article.authorId);
                return (
                  <Link
                    key={article.id}
                    href={`/article/${article.slug}`}
                    className="flex gap-4 rounded-xl border border-stone-200 p-4 hover:border-blue-300 hover:bg-blue-50/50 dark:border-stone-700 dark:hover:border-blue-700 dark:hover:bg-blue-950/30 transition-colors"
                  >
                    <img
                      src={article.coverImage}
                      alt=""
                      className="h-20 w-20 rounded-lg object-cover shrink-0"
                    />
                    <div className="min-w-0">
                      <span className={`inline-block rounded-full px-2 py-0.5 text-xs font-medium ${CATEGORY_COLORS[article.category]}`}>
                        {formatCategory(article.category)}
                      </span>
                      <h3 className="mt-1 font-semibold text-stone-900 dark:text-stone-100 line-clamp-1">
                        {article.title}
                      </h3>
                      <p className="text-sm text-stone-500 line-clamp-1">
                        {author?.name} · {article.readingTime} min read
                      </p>
                    </div>
                  </Link>
                );
              })}
            </>
          )}
        </div>
      )}
    </div>
  );
}
