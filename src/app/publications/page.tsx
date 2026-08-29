"use client";

import Link from "next/link";
import { FollowPublicationButton } from "@/components/FollowButton";
import { useStore } from "@/lib/store";

export default function PublicationsPage() {
  const { publications } = useStore();

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-bold tracking-tight">Publications</h1>
      <p className="mt-3 text-stone-600 dark:text-stone-400">
        Curated collections of stories — follow a publication to see its work in your Following feed.
      </p>
      <ul className="mt-10 space-y-8">
        {publications.map((p) => (
          <li
            key={p.id}
            className="overflow-hidden rounded-2xl border border-stone-200 dark:border-stone-800"
          >
            <img src={p.coverImage} alt="" className="h-40 w-full object-cover" />
            <div className="flex items-start justify-between gap-4 p-6">
              <div>
                <Link href={`/publication/${p.slug}`} className="text-xl font-semibold hover:text-green-700">
                  {p.name}
                </Link>
                <p className="mt-2 text-sm text-stone-600 dark:text-stone-400">{p.description}</p>
                <p className="mt-2 text-xs text-stone-500">
                  {p.articleIds.length} stor{p.articleIds.length === 1 ? "y" : "ies"}
                </p>
              </div>
              <FollowPublicationButton publicationId={p.id} />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
