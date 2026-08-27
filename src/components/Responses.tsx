"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useStore } from "@/lib/store";
import { formatRelative } from "@/lib/utils";

export function Responses({ articleId }: { articleId: string }) {
  const { user, responses, addResponse, clapResponse, responseClaps } = useStore();
  const router = useRouter();
  const [body, setBody] = useState("");
  const list = responses
    .filter((r) => r.articleId === articleId)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  return (
    <section className="mt-16 border-t border-stone-200 pt-10 dark:border-stone-800">
      <h2 className="text-xl font-semibold text-stone-900 dark:text-stone-100">
        Responses ({list.length})
      </h2>

      <form
        className="mt-6"
        onSubmit={(e) => {
          e.preventDefault();
          if (!user) {
            router.push("/signin");
            return;
          }
          addResponse(articleId, body);
          setBody("");
        }}
      >
        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder={user ? "What are your thoughts?" : "Sign in to leave a response"}
          rows={3}
          className="w-full rounded-xl border border-stone-200 bg-white p-3 text-sm dark:border-stone-700 dark:bg-stone-900"
        />
        <button
          type="submit"
          disabled={!body.trim()}
          className="mt-3 rounded-full bg-green-700 px-4 py-2 text-sm font-medium text-white disabled:opacity-40"
        >
          Respond
        </button>
      </form>

      <div className="mt-8 space-y-6">
        {list.map((r) => (
          <div key={r.id} className="flex gap-3">
            <img src={r.authorAvatar} alt="" className="h-10 w-10 rounded-full object-cover" />
            <div className="flex-1">
              <p className="text-sm font-medium">{r.authorName}</p>
              <p className="text-xs text-stone-500">{formatRelative(r.createdAt)}</p>
              <p className="mt-2 text-sm leading-relaxed text-stone-700 dark:text-stone-300">{r.body}</p>
              <button
                type="button"
                onClick={() => clapResponse(r.id)}
                className="mt-2 text-xs text-stone-500 hover:text-green-700"
              >
                👏 {r.claps}
                {responseClaps[r.id] ? " · clapped" : ""}
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
