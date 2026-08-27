"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useStore } from "@/lib/store";

export default function StatsPage() {
  const { user, userArticles, clapTotals, responses, ready } = useStore();
  const router = useRouter();

  useEffect(() => {
    if (ready && !user) router.replace("/signin?next=/me/stats");
  }, [ready, user, router]);

  if (!user) return null;

  const mine = userArticles.filter((a) => a.authorId === user.id && a.status !== "draft");
  const views = mine.reduce((sum, a) => sum + (clapTotals[a.id] ?? 0) * 12 + a.readingTime * 40, 0);
  const claps = mine.reduce((sum, a) => sum + (clapTotals[a.id] ?? 0), 0);
  const comments = responses.filter((r) => mine.some((a) => a.id === r.articleId)).length;

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-bold">Stats</h1>
      <p className="mt-2 text-stone-500">How your stories are performing.</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <Stat label="Estimated reads" value={views.toLocaleString()} />
        <Stat label="Claps" value={claps.toLocaleString()} />
        <Stat label="Responses" value={String(comments)} />
      </div>
      <div className="mt-10 divide-y divide-stone-200 dark:divide-stone-800">
        {mine.length === 0 && <p className="py-12 text-center text-stone-500">Publish a story to see stats.</p>}
        {mine.map((a) => (
          <div key={a.id} className="flex items-center justify-between py-4">
            <div>
              <p className="font-medium">{a.title}</p>
              <p className="text-xs text-stone-500">{a.status ?? "published"}</p>
            </div>
            <p className="text-sm text-stone-500">{clapTotals[a.id] ?? 0} claps</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-stone-200 p-5 dark:border-stone-800">
      <p className="text-sm text-stone-500">{label}</p>
      <p className="mt-2 text-3xl font-semibold">{value}</p>
    </div>
  );
}
