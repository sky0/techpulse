"use client";

import { use } from "react";
import Link from "next/link";
import { ArticleCard } from "@/components/ArticleCard";
import { FollowPublicationButton } from "@/components/FollowButton";
import { useStore } from "@/lib/store";

export default function PublicationPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const { publications, publishedArticles, getAuthor, ready } = useStore();
  const publication = publications.find((p) => p.slug === slug);
  const editor = publication ? getAuthor(publication.editorId) : undefined;
  const stories = publishedArticles.filter((a) => a.publicationId === publication?.id);

  if (!ready) return <p className="py-24 text-center text-stone-500">Loading…</p>;
  if (!publication) {
    return (
      <div className="py-24 text-center">
        <p className="text-lg font-semibold">Publication not found</p>
        <Link href="/publications" className="mt-4 inline-block text-sm text-green-700">
          All publications
        </Link>
      </div>
    );
  }

  return (
    <div>
      <div className="relative h-56">
        <img src={publication.coverImage} alt="" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 mx-auto flex max-w-6xl items-end px-4 pb-8 sm:px-6">
          <div className="text-white">
            <h1 className="text-3xl font-bold">{publication.name}</h1>
            <p className="mt-2 max-w-2xl text-sm text-white/80">{publication.description}</p>
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          {editor && (
            <Link href={`/author/${editor.id}`} className="text-sm text-stone-600">
              Edited by <span className="font-medium text-stone-900 dark:text-stone-100">{editor.name}</span>
            </Link>
          )}
          <FollowPublicationButton publicationId={publication.id} />
        </div>
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {stories.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      </div>
    </div>
  );
}
