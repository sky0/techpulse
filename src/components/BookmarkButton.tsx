"use client";

import { useRouter } from "next/navigation";
import { useStore } from "@/lib/store";

export function BookmarkButton({ articleId }: { articleId: string }) {
  const { user, isBookmarked, toggleBookmark } = useStore();
  const router = useRouter();
  const saved = isBookmarked(articleId);

  return (
    <button
      type="button"
      onClick={() => {
        if (!user) {
          router.push("/signin?next=/me/library");
          return;
        }
        toggleBookmark(articleId);
      }}
      className={`flex h-10 w-10 items-center justify-center rounded-full border transition-colors ${
        saved
          ? "border-stone-900 bg-stone-900 text-white dark:border-white dark:bg-white dark:text-stone-900"
          : "border-stone-300 text-stone-600 hover:border-stone-900 dark:border-stone-600"
      }`}
      aria-label={saved ? "Remove bookmark" : "Save to reading list"}
      title={saved ? "Saved" : "Save"}
    >
      <svg className="h-4 w-4" fill={saved ? "currentColor" : "none"} viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
      </svg>
    </button>
  );
}
