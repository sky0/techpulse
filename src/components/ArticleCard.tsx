"use client";

import Link from "next/link";
import { CATEGORY_COLORS } from "@/types";
import type { Article } from "@/types";
import { formatDate, formatCategory } from "@/lib/utils";
import { useStore } from "@/lib/store";

interface ArticleCardProps {
  article: Article;
  featured?: boolean;
}

export function ArticleCard({ article, featured = false }: ArticleCardProps) {
  const { getAuthor, publications } = useStore();
  const author = getAuthor(article.authorId);
  const publication = article.publicationId
    ? publications.find((p) => p.id === article.publicationId)
    : undefined;

  if (featured) {
    return (
      <Link
        href={`/article/${article.slug}`}
        className="group grid gap-6 md:grid-cols-2 md:gap-8 items-center"
      >
        <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-stone-100 dark:bg-stone-800">
          <img
            src={article.coverImage}
            alt={article.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className={`inline-block rounded-full px-3 py-1 text-xs font-medium ${CATEGORY_COLORS[article.category]}`}>
              {formatCategory(article.category)}
            </span>
            {publication && (
              <span className="text-xs font-medium text-green-700">{publication.name}</span>
            )}
          </div>
          <h2 className="mt-4 text-2xl font-bold tracking-tight text-stone-900 dark:text-stone-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors sm:text-3xl">
            {article.title}
          </h2>
          <p className="mt-3 text-stone-600 dark:text-stone-400 line-clamp-3">
            {article.excerpt}
          </p>
          <div className="mt-6 flex items-center gap-3">
            {author && (
              <img
                src={author.avatar}
                alt={author.name}
                className="h-10 w-10 rounded-full object-cover"
              />
            )}
            <div>
              <p className="text-sm font-medium text-stone-900 dark:text-stone-100">
                {author?.name}
              </p>
              <p className="text-xs text-stone-500">
                {formatDate(article.publishedAt)} · {article.readingTime} min read
              </p>
            </div>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link
      href={`/article/${article.slug}`}
      className="group flex flex-col"
    >
      <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-stone-100 dark:bg-stone-800">
        <img
          src={article.coverImage}
          alt={article.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="mt-4 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${CATEGORY_COLORS[article.category]}`}>
            {formatCategory(article.category)}
          </span>
          {publication && <span className="text-xs text-green-700">{publication.name}</span>}
        </div>
        <h3 className="mt-2 text-lg font-semibold text-stone-900 dark:text-stone-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-2">
          {article.title}
        </h3>
        <p className="mt-2 text-sm text-stone-600 dark:text-stone-400 line-clamp-2">
          {article.excerpt}
        </p>
      </div>
      <div className="mt-4 flex items-center gap-2">
        {author && (
          <img
            src={author.avatar}
            alt={author.name}
            className="h-7 w-7 rounded-full object-cover"
          />
        )}
        <span className="text-xs text-stone-500">
          {author?.name} · {article.readingTime} min
        </span>
      </div>
    </Link>
  );
}
