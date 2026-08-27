"use client";

import { useEffect, useState } from "react";
import { useStore } from "@/lib/store";
import { ClapButton } from "@/components/ClapButton";
import { BookmarkButton } from "@/components/BookmarkButton";
import { ShareMenu } from "@/components/ShareMenu";

export function ArticleToolbar({
  articleId,
  title,
  slug,
}: {
  articleId: string;
  title: string;
  slug: string;
}) {
  const { lists, addToList, user } = useStore();
  const [open, setOpen] = useState(false);

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-y border-stone-200 py-4 dark:border-stone-800">
      <ClapButton articleId={articleId} />
      <div className="flex items-center gap-2">
        <BookmarkButton articleId={articleId} />
        <div className="relative">
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-stone-300 text-stone-600 hover:border-stone-900 dark:border-stone-600"
            title="Add to list"
          >
            +
          </button>
          {open && user && (
            <div className="absolute right-0 z-20 mt-2 w-52 rounded-lg border border-stone-200 bg-white p-2 shadow-lg dark:border-stone-700 dark:bg-stone-900">
              <p className="px-2 pb-1 text-xs text-stone-500">Add to list</p>
              {lists.map((list) => (
                <button
                  key={list.id}
                  type="button"
                  onClick={() => {
                    addToList(list.id, articleId);
                    setOpen(false);
                  }}
                  className="block w-full rounded px-2 py-1.5 text-left text-sm hover:bg-stone-50 dark:hover:bg-stone-800"
                >
                  {list.name}
                  {list.articleIds.includes(articleId) ? " ✓" : ""}
                </button>
              ))}
            </div>
          )}
        </div>
        <ShareMenu title={title} slug={slug} />
      </div>
    </div>
  );
}

export function HighlightLayer({ articleId }: { articleId: string }) {
  const { user, addHighlight } = useStore();
  const [menu, setMenu] = useState<{ x: number; y: number; text: string } | null>(null);

  useEffect(() => {
    function onMouseUp() {
      const sel = window.getSelection();
      const text = sel?.toString().trim() ?? "";
      if (!text || text.length < 8) {
        setMenu(null);
        return;
      }
      const range = sel?.getRangeAt(0);
      const rect = range?.getBoundingClientRect();
      if (!rect) return;
      setMenu({
        x: rect.left + rect.width / 2,
        y: rect.top - 44,
        text,
      });
    }
    document.addEventListener("mouseup", onMouseUp);
    return () => document.removeEventListener("mouseup", onMouseUp);
  }, []);

  if (!menu) return null;

  return (
    <div
      className="fixed z-30 -translate-x-1/2 rounded-full bg-stone-900 px-3 py-1.5 text-xs text-white shadow-lg"
      style={{ left: menu.x, top: menu.y }}
    >
      <button
        type="button"
        onClick={() => {
          if (!user) return;
          addHighlight(articleId, menu.text);
          window.getSelection()?.removeAllRanges();
          setMenu(null);
        }}
      >
        {user ? "Highlight" : "Sign in to highlight"}
      </button>
    </div>
  );
}
