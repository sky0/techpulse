"use client";

import { useEffect } from "react";
import { useStore } from "@/lib/store";
import { ArticleContent } from "@/components/ArticleContent";
import { CategoryPill } from "@/components/CategoryPill";
import { FollowAuthorButton } from "@/components/FollowButton";
import { ArticleToolbar, HighlightLayer } from "@/components/ArticleToolbar";
import { ReadingProgress } from "@/components/ReadingProgress";
import { Responses } from "@/components/Responses";
import { RelatedArticles } from "@/components/RelatedArticles";
import { formatDate } from "@/lib/utils";
import Link from "next/link";
import type { Article } from "@/types";

export function ArticleView({ slug }: { slug: string }) {
  const { getArticle, user, ready } = useStore();
  const article = getArticle(slug);

  if (!ready) {
    return <p className="py-24 text-center text-stone-500">Loading story…</p>;
  }
  if (!article || (article.status === "draft" && article.authorId !== user?.id)) {
    return (
      <div className="py-24 text-center">
        <p className="text-lg font-semibold">Story not found</p>
        <Link href="/" className="mt-4 inline-block text-sm text-green-700">
          Back home
        </Link>
      </div>
    );
  }

  return <ArticleBody article={article} />;
}

function ArticleBody({ article }: { article: Article }) {
  const {
    getAuthor,
    highlights,
    removeHighlight,
    user,
    publications,
    recordHistory,
  } = useStore();
  const author = getAuthor(article.authorId);
  const publication = article.publicationId
    ? publications.find((p) => p.id === article.publicationId)
    : undefined;
  const mine = highlights.filter((h) => h.articleId === article.id);
  const canRead =
    !article.membersOnly || article.authorId === user?.id || Boolean(user?.isMember);

  useEffect(() => {
    if (user && article.status !== "draft") recordHistory(article.id);
  }, [user, article.id, article.status, recordHistory]);

  return (
    <article className="relative">
      <ReadingProgress />
      <HighlightLayer articleId={article.id} />
      <div className="relative h-64 sm:h-80 lg:h-96">
        <img src={article.coverImage} alt={article.title} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        {article.membersOnly && (
          <span className="absolute top-4 left-4 rounded-full bg-yellow-400 px-3 py-1 text-xs font-semibold text-stone-900">
            Members only
          </span>
        )}
      </div>

      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        {publication && (
          <Link
            href={`/publication/${publication.slug}`}
            className="text-sm font-medium text-green-700 hover:underline"
          >
            {publication.name}
          </Link>
        )}
        <div className="mt-3 flex items-center gap-3">
          <CategoryPill category={article.category} href={`/category/${article.category}`} />
          {article.status === "draft" && (
            <span className="text-xs uppercase tracking-wide text-amber-600">Draft</span>
          )}
        </div>

        <h1 className="mt-6 text-3xl font-bold tracking-tight text-stone-900 dark:text-stone-100 sm:text-4xl lg:text-5xl leading-tight">
          {article.title}
        </h1>
        {article.subtitle && (
          <p className="mt-4 text-xl text-stone-600 dark:text-stone-400 leading-relaxed">
            {article.subtitle}
          </p>
        )}

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          {author && (
            <div className="flex items-center gap-3">
              <Link href={`/author/${author.id}`}>
                <img src={author.avatar} alt={author.name} className="h-12 w-12 rounded-full object-cover" />
              </Link>
              <div>
                <div className="flex items-center gap-2">
                  <Link href={`/author/${author.id}`} className="font-semibold hover:text-green-700">
                    {author.name}
                  </Link>
                  <FollowAuthorButton authorId={author.id} compact />
                </div>
                <p className="text-sm text-stone-500">
                  {formatDate(article.publishedAt)} · {article.readingTime} min read
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {article.tags.map((tag) => (
            <Link
              key={tag}
              href={`/tag/${encodeURIComponent(tag)}`}
              className="rounded-full bg-stone-100 px-3 py-1 text-xs font-medium text-stone-600 hover:bg-stone-200 dark:bg-stone-800 dark:text-stone-400"
            >
              {tag}
            </Link>
          ))}
        </div>

        <div className="mt-8">
          <ArticleToolbar articleId={article.id} title={article.title} slug={article.slug} />
        </div>

        {canRead ? (
          <div className="mt-10">
            <ArticleContent content={article.content} />
          </div>
        ) : (
          <div className="mt-10 rounded-2xl border border-yellow-300 bg-yellow-50 p-8 text-center dark:border-yellow-800 dark:bg-yellow-950/40">
            <p className="font-semibold">This story is for members.</p>
            <p className="mt-2 text-sm text-stone-600 dark:text-stone-400">
              Become a TechPulse member to keep reading. Membership is free in this demo.
            </p>
            <Link
              href={user ? "/membership" : "/signin?next=/membership"}
              className="mt-4 inline-block rounded-full bg-stone-900 px-5 py-2 text-sm text-white"
            >
              {user ? "Become a member" : "Sign in to continue"}
            </Link>
          </div>
        )}

        {mine.length > 0 && (
          <div className="mt-10 rounded-xl border border-yellow-200 bg-yellow-50 p-4 dark:border-yellow-900 dark:bg-yellow-950/30">
            <h3 className="text-sm font-semibold">Your highlights</h3>
            <ul className="mt-3 space-y-3">
              {mine.map((h) => (
                <li key={h.id} className="text-sm">
                  <blockquote className="border-l-2 border-yellow-500 pl-3 italic">{h.text}</blockquote>
                  <button
                    type="button"
                    onClick={() => removeHighlight(h.id)}
                    className="mt-1 text-xs text-stone-500 hover:text-red-600"
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-10">
          <ArticleToolbar articleId={article.id} title={article.title} slug={article.slug} />
        </div>

        {author && (
          <div className="mt-16 rounded-2xl border border-stone-200 bg-stone-50 p-6 dark:border-stone-800 dark:bg-stone-900">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-4">
                <img src={author.avatar} alt={author.name} className="h-16 w-16 rounded-full object-cover" />
                <div>
                  <p className="text-sm text-stone-500 mb-1">Written by</p>
                  <Link href={`/author/${author.id}`} className="text-lg font-semibold hover:text-green-700">
                    {author.name}
                  </Link>
                  <p className="mt-1 text-sm text-green-700">{author.role}</p>
                  <p className="mt-3 text-sm text-stone-600 dark:text-stone-400 leading-relaxed">{author.bio}</p>
                </div>
              </div>
              <FollowAuthorButton authorId={author.id} />
            </div>
          </div>
        )}

        {canRead && (
          <>
            <Responses articleId={article.id} />
            <RelatedArticles article={article} />
          </>
        )}
      </div>
    </article>
  );
}
