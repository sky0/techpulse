"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArticleCard } from "@/components/ArticleCard";
import { FollowAuthorButton } from "@/components/FollowButton";
import { getAuthorById } from "@/data/authors";
import { useStore } from "@/lib/store";
import type { Article, Highlight, ResponseComment } from "@/types";

type Tab = "stories" | "about" | "activity";

export function AuthorProfile({ id }: { id: string }) {
  const {
    getAuthor,
    publishedArticles,
    userArticles,
    user,
    ready,
    followerCounts,
    followingCounts,
    mutedAuthors,
    muteAuthor,
  } = useStore();
  const author = getAuthor(id) || getAuthorById(id);
  const [tab, setTab] = useState<Tab>("stories");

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
  const muted = mutedAuthors.includes(id);
  const followers = followerCounts[id] ?? 0;
  const following = followingCounts[id] ?? 0;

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
            <div className="flex items-center justify-center gap-2">
              <FollowAuthorButton authorId={id} />
              {user && !isMe && (
                <button
                  type="button"
                  onClick={() => muteAuthor(id)}
                  className="rounded-full border border-stone-300 px-4 py-1.5 text-sm text-stone-600 dark:border-stone-600"
                >
                  {muted ? "Unmute" : "Mute"}
                </button>
              )}
            </div>
          </div>
          <p className="mt-4 max-w-2xl text-stone-600 dark:text-stone-400 leading-relaxed">{author.bio}</p>
          <p className="mt-4 text-sm text-stone-500">
            {followers} follower{followers === 1 ? "" : "s"} · {following} following ·{" "}
            {authorArticles.published.length} stor
            {authorArticles.published.length === 1 ? "y" : "ies"}
          </p>
        </div>
      </div>

      <div className="mt-10 flex gap-6 border-b border-stone-200 dark:border-stone-800">
        {(
          [
            ["stories", "Stories"],
            ["about", "About"],
            ["activity", "Activity"],
          ] as const
        ).map(([idTab, label]) => (
          <button
            key={idTab}
            type="button"
            onClick={() => setTab(idTab)}
            className={`-mb-px border-b-2 pb-3 text-sm ${
              tab === idTab
                ? "border-stone-900 font-medium dark:border-white"
                : "border-transparent text-stone-500"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === "stories" && (
        <>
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
        </>
      )}

      {tab === "about" && (
        <div className="mt-10 max-w-2xl">
          <p className="text-stone-600 dark:text-stone-400 leading-relaxed">{author.bio}</p>
          <p className="mt-4 text-sm text-stone-500">{author.role}</p>
        </div>
      )}

      {tab === "activity" && <AuthorActivity authorId={id} />}
    </div>
  );
}

function AuthorActivity({ authorId }: { authorId: string }) {
  const [data, setData] = useState<{
    hidden: boolean;
    claps: { count: number; article: Article }[];
    highlights: Highlight[];
    responses: ResponseComment[];
  } | null>(null);

  useEffect(() => {
    fetch(`/api/authors/${authorId}/activity`)
      .then((r) => r.json())
      .then(setData)
      .catch(() => setData({ hidden: true, claps: [], highlights: [], responses: [] }));
  }, [authorId]);

  if (!data) return <p className="mt-10 text-sm text-stone-500">Loading activity…</p>;
  if (data.hidden) {
    return (
      <p className="mt-10 text-stone-500">This writer has turned off activity on their profile.</p>
    );
  }

  return (
    <div className="mt-10 grid gap-10 lg:grid-cols-3">
      <section>
        <h3 className="font-semibold">Claps</h3>
        <ul className="mt-4 space-y-3 text-sm">
          {data.claps.length === 0 && <li className="text-stone-500">No claps yet.</li>}
          {data.claps.map((c) => (
            <li key={c.article.id}>
              <Link href={`/article/${c.article.slug}`} className="hover:underline">
                {c.article.title}
              </Link>
              <span className="text-stone-500"> · {c.count}</span>
            </li>
          ))}
        </ul>
      </section>
      <section>
        <h3 className="font-semibold">Highlights</h3>
        <ul className="mt-4 space-y-3 text-sm">
          {data.highlights.length === 0 && <li className="text-stone-500">No highlights yet.</li>}
          {data.highlights.map((h) => (
            <li key={h.id} className="border-l-2 border-yellow-400 pl-3 italic">
              {h.text}
            </li>
          ))}
        </ul>
      </section>
      <section>
        <h3 className="font-semibold">Responses</h3>
        <ul className="mt-4 space-y-3 text-sm">
          {data.responses.length === 0 && <li className="text-stone-500">No responses yet.</li>}
          {data.responses.map((r) => (
            <li key={r.id}>{r.body}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}
