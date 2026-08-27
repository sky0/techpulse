"use client";

import { use, useMemo } from "react";
import Link from "next/link";
import { ArticleCard } from "@/components/ArticleCard";
import { FollowAuthorButton } from "@/components/FollowButton";
import { getAuthorById } from "@/data/authors";
import { useStore } from "@/lib/store";

export default function AuthorPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { getAuthor, publishedArticles, userArticles, user, ready } = useStore();
  const author = getAuthor(id) || getAuthorById(id);

  const authorArticles = useMemo(() => {
    const published = publishedArticles.filter((a) => a.authorId === id);
    const drafts =
      user?.id === id ? userArticles.filter((a) => a.authorId === id && a.status === "draft") : [];
    return { published, drafts };
  }, [id, publishedArticles, userArticles, user]);

  if (!ready) {
    return <p className="py-24 text-center text-stone-500">Loading profile…</p>;
  }

  if (!author) {
    return (
      <div className="py-24 text-center">
        <p className="text-lg font-semibold">Author not found</p>
        <Link href="/" className="mt-4 inline-block text-sm text-green-700">
          Back home
        </Link>
      </div>
    );
  }

  const isMe = user?.id === id;

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="flex flex-col items-center text-center sm:flex-row sm:items-start sm:text-left gap-6">
        <img
          src={author.avatar}
          alt={author.name}
          className="h-24 w-24 rounded-full object-cover ring-4 ring-stone-100 dark:ring-stone-800"
        />
        <div className="flex-1">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">{author.name}</h1>
              <p className="mt-1 text-lg text-green-700">{author.role}</p>
            </div>
            <FollowAuthorButton authorId={id} />
          </div>
          <p className="mt-4 max-w-2xl text-stone-600 dark:text-stone-400 leading-relaxed">{author.bio}</p>
          <p className="mt-4 text-sm text-stone-500">
            {authorArticles.published.length} stor
            {authorArticles.published.length === 1 ? "y" : "ies"} published
          </p>
        </div>
      </div>

      {isMe && authorArticles.drafts.length > 0 && (
        <div className="mt-12">
          <h2 className="text-xl font-semibold">Drafts</h2>
          <div className="mt-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {authorArticles.drafts.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </div>
      )}

      <div className="mt-12">
        <h2 className="text-xl font-semibold">Stories</h2>
        <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {authorArticles.published.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      </div>
    </div>
  );
}
