"use client";

import Link from "next/link";
import type { Article } from "@/types";
import { useStore } from "@/lib/store";
import { formatDate } from "@/lib/utils";
import { BookmarkButton } from "@/components/BookmarkButton";

export function RelatedArticles({ article }: { article: Article }) {
  const { publishedArticles, getAuthor } = useStore();
  const related = publishedArticles
    .filter(
      (a) =>
        a.id !== article.id &&
        (a.category === article.category || a.tags.some((t) => article.tags.includes(t)))
    )
    .slice(0, 3);

  const moreFromAuthor = publishedArticles
    .filter((a) => a.id !== article.id && a.authorId === article.authorId)
    .slice(0, 3);

  return (
    <div className="mt-16 space-y-12">
      {moreFromAuthor.length > 0 && (
        <section>
          <h2 className="text-lg font-semibold">More from {getAuthor(article.authorId)?.name}</h2>
          <div className="mt-4 divide-y divide-stone-200 dark:divide-stone-800">
            {moreFromAuthor.map((a) => (
              <RelatedRow key={a.id} article={a} />
            ))}
          </div>
        </section>
      )}
      {related.length > 0 && (
        <section>
          <h2 className="text-lg font-semibold">Recommended</h2>
          <div className="mt-4 divide-y divide-stone-200 dark:divide-stone-800">
            {related.map((a) => (
              <RelatedRow key={a.id} article={a} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function RelatedRow({ article }: { article: Article }) {
  const { getAuthor } = useStore();
  const author = getAuthor(article.authorId);
  return (
    <div className="flex items-start justify-between gap-4 py-4">
      <Link href={`/article/${article.slug}`} className="min-w-0">
        <p className="text-xs text-stone-500">
          {author?.name} · {formatDate(article.publishedAt)}
        </p>
        <h3 className="mt-1 font-semibold text-stone-900 dark:text-stone-100">{article.title}</h3>
        <p className="mt-1 line-clamp-2 text-sm text-stone-500">{article.excerpt}</p>
      </Link>
      <BookmarkButton articleId={article.id} />
    </div>
  );
}
