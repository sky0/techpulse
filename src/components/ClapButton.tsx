"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useStore } from "@/lib/store";
import { formatClaps } from "@/lib/utils";

export function ClapButton({ articleId }: { articleId: string }) {
  const { user, clap, clapsByUser, clapTotals } = useStore();
  const router = useRouter();
  const mine = clapsByUser[articleId] ?? 0;
  const total = clapTotals[articleId] ?? 0;
  const [burst, setBurst] = useState(0);
  const holdRef = useRef<number | null>(null);

  function doClap() {
    if (!user) {
      router.push(`/signin?next=${encodeURIComponent(window.location.pathname)}`);
      return;
    }
    if (mine >= 50) return;
    clap(articleId);
    setBurst((b) => b + 1);
  }

  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={doClap}
        onMouseDown={() => {
          holdRef.current = window.setInterval(doClap, 120);
        }}
        onMouseUp={() => {
          if (holdRef.current) window.clearInterval(holdRef.current);
        }}
        onMouseLeave={() => {
          if (holdRef.current) window.clearInterval(holdRef.current);
        }}
        className={`relative flex h-10 w-10 items-center justify-center rounded-full border transition-colors ${
          mine > 0
            ? "border-green-500 bg-green-50 text-green-700 dark:bg-green-950 dark:text-green-300"
            : "border-stone-300 text-stone-600 hover:border-green-500 hover:text-green-600 dark:border-stone-600"
        }`}
        aria-label="Clap"
        title={user ? `${mine}/50 claps from you` : "Sign in to clap"}
      >
        <span className="text-lg" key={burst}>
          👏
        </span>
      </button>
      <span className="text-sm text-stone-500">{formatClaps(total)}</span>
    </div>
  );
}
