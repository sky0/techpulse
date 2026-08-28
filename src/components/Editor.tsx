"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useStore } from "@/lib/store";
import { CATEGORIES, CATEGORY_LABELS, type Article, type Category } from "@/types";

export function Editor() {
  const { user, saveArticle, getArticle, ready } = useStore();
  const router = useRouter();
  const params = useSearchParams();
  const editSlug = params.get("edit");

  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState<Category>("frontend");
  const [tags, setTags] = useState("");
  const [coverImage, setCoverImage] = useState("");
  const [membersOnly, setMembersOnly] = useState(false);
  const [articleId, setArticleId] = useState<string | undefined>();
  const [loaded, setLoaded] = useState(!editSlug);

  useEffect(() => {
    if (!ready) return;
    if (!user) router.replace("/signin?next=/write");
  }, [ready, user, router]);

  useEffect(() => {
    if (!ready || !editSlug) return;
    const existing = getArticle(editSlug);
    if (!existing) return;
    setArticleId(existing.id);
    setTitle(existing.title);
    setSubtitle(existing.subtitle);
    setContent(existing.content.replace(/<p>/g, "").replace(/<\/p>/g, "\n\n").replace(/<h2>/g, "## ").replace(/<\/h2>/g, "\n\n").replace(/<br\s*\/?>/g, "\n"));
    setCategory(existing.category);
    setTags(existing.tags.join(", "));
    setCoverImage(existing.coverImage);
    setMembersOnly(Boolean(existing.membersOnly));
    setLoaded(true);
  }, [ready, editSlug, getArticle]);

  async function persist(status: Article["status"]) {
    const article = await saveArticle({
      id: articleId,
      title,
      subtitle,
      content,
      category,
      tags,
      coverImage,
      membersOnly,
      status: status ?? "draft",
    });
    if (status === "published") router.push(`/article/${article.slug}`);
    else router.push("/me/stories");
  }

  if (!user || !loaded) {
    return <p className="px-4 py-20 text-center text-stone-500">Loading editor…</p>;
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <div className="flex items-center justify-between">
        <p className="text-sm text-stone-500">Draft in {user.name}</p>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => persist("draft")}
            className="rounded-full border border-stone-300 px-4 py-2 text-sm dark:border-stone-600"
          >
            Save draft
          </button>
          <button
            type="button"
            onClick={() => persist("published")}
            disabled={!title.trim()}
            className="rounded-full bg-green-700 px-4 py-2 text-sm font-medium text-white disabled:opacity-40"
          >
            Publish
          </button>
        </div>
      </div>

      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Title"
        className="mt-10 w-full border-none bg-transparent text-4xl font-bold outline-none placeholder:text-stone-300"
      />
      <input
        value={subtitle}
        onChange={(e) => setSubtitle(e.target.value)}
        placeholder="Subtitle (optional)"
        className="mt-3 w-full border-none bg-transparent text-xl text-stone-500 outline-none placeholder:text-stone-300"
      />
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Tell your story… Use blank lines between paragraphs. ## for headings. **bold** for emphasis."
        className="mt-8 min-h-[420px] w-full resize-y border-none bg-transparent font-serif text-lg leading-relaxed outline-none placeholder:text-stone-300"
      />

      <div className="mt-8 grid gap-4 border-t border-stone-200 pt-8 dark:border-stone-800 sm:grid-cols-2">
        <label className="text-sm">
          Topic
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as Category)}
            className="mt-1 w-full rounded-lg border border-stone-200 px-3 py-2 dark:border-stone-700 dark:bg-stone-900"
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {CATEGORY_LABELS[c]}
              </option>
            ))}
          </select>
        </label>
        <label className="text-sm">
          Tags (comma separated)
          <input
            value={tags}
            onChange={(e) => setTags(e.target.value)}
            className="mt-1 w-full rounded-lg border border-stone-200 px-3 py-2 dark:border-stone-700 dark:bg-stone-900"
          />
        </label>
        <label className="text-sm sm:col-span-2">
          Cover image URL
          <input
            value={coverImage}
            onChange={(e) => setCoverImage(e.target.value)}
            placeholder="https://…"
            className="mt-1 w-full rounded-lg border border-stone-200 px-3 py-2 dark:border-stone-700 dark:bg-stone-900"
          />
        </label>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={membersOnly} onChange={(e) => setMembersOnly(e.target.checked)} />
          Members-only story
        </label>
      </div>
    </div>
  );
}
