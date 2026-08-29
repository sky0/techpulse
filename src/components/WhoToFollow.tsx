"use client";

import Link from "next/link";
import { authors } from "@/data/authors";
import { useStore } from "@/lib/store";
import { FollowAuthorButton, FollowPublicationButton, FollowTopicButton } from "@/components/FollowButton";
import { CATEGORIES, CATEGORY_LABELS } from "@/types";

export function WhoToFollow() {
  const { followingAuthors, followingPublications, user, publishedArticles, clapTotals, publications } =
    useStore();
  const suggestions = authors.filter((a) => a.id !== user?.id && !followingAuthors.includes(a.id)).slice(0, 4);

  const trending = [...publishedArticles]
    .sort((a, b) => (clapTotals[b.id] ?? 0) - (clapTotals[a.id] ?? 0))
    .slice(0, 4);

  return (
    <aside className="space-y-10">
      <div>
        <h3 className="text-sm font-semibold text-stone-900 dark:text-stone-100">Staff Picks</h3>
        <ul className="mt-4 space-y-4">
          {trending.map((a) => (
            <li key={a.id}>
              <Link href={`/article/${a.slug}`} className="text-sm font-medium hover:underline">
                {a.title}
              </Link>
              <p className="text-xs text-stone-500">{clapTotals[a.id] ?? 0} claps</p>
            </li>
          ))}
        </ul>
      </div>

        <div>
          <h3 className="text-sm font-semibold">Recommended topics</h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <Link
                key={c}
                href={`/category/${c}`}
                className="rounded-full bg-stone-100 px-3 py-1 text-xs text-stone-700 hover:bg-stone-200 dark:bg-stone-800 dark:text-stone-300"
              >
                {CATEGORY_LABELS[c]}
              </Link>
            ))}
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {CATEGORIES.slice(0, 4).map((c) => (
              <div key={`f-${c}`} className="flex items-center gap-1 text-xs text-stone-500">
                {CATEGORY_LABELS[c]}
                <FollowTopicButton topic={c} />
              </div>
            ))}
          </div>
        </div>

      {publications.length > 0 && (
        <div>
          <h3 className="text-sm font-semibold">
            <Link href="/publications" className="hover:underline">
              Publications
            </Link>
          </h3>
          <ul className="mt-4 space-y-4">
            {publications
              .filter((p) => !followingPublications.includes(p.id))
              .slice(0, 3)
              .map((p) => (
                <li key={p.id} className="flex items-start justify-between gap-3">
                  <Link href={`/publication/${p.slug}`}>
                    <p className="text-sm font-medium">{p.name}</p>
                    <p className="line-clamp-2 text-xs text-stone-500">{p.description}</p>
                  </Link>
                  <FollowPublicationButton publicationId={p.id} />
                </li>
              ))}
          </ul>
        </div>
      )}

      <div>
        <h3 className="text-sm font-semibold">Who to follow</h3>
        <ul className="mt-4 space-y-4">
          {suggestions.map((a) => (
            <li key={a.id} className="flex items-start justify-between gap-3">
              <Link href={`/author/${a.id}`} className="flex gap-2">
                <img src={a.avatar} alt="" className="h-8 w-8 rounded-full object-cover" />
                <div>
                  <p className="text-sm font-medium">{a.name}</p>
                  <p className="line-clamp-2 text-xs text-stone-500">{a.bio}</p>
                </div>
              </Link>
              <FollowAuthorButton authorId={a.id} compact />
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
