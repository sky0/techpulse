"use client";

import { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useStore } from "@/lib/store";
import { authors } from "@/data/authors";

export function AuthForm({ mode }: { mode: "signin" | "signup" }) {
  const { user, signIn } = useStore();
  const router = useRouter();
  const params = useSearchParams();
  const next = params.get("next") || "/";

  useEffect(() => {
    if (user) router.replace(next);
  }, [user, next, router]);

  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <h1 className="text-center text-3xl font-bold tracking-tight">
        {mode === "signin" ? "Welcome back." : "Join TechPulse."}
      </h1>
      <p className="mt-3 text-center text-stone-500">
        {mode === "signin"
          ? "Sign in to write, clap, follow, and save stories."
          : "Create an account to publish stories and build your reading list."}
      </p>

      <form
        className="mt-10 space-y-4"
        onSubmit={async (e) => {
          e.preventDefault();
          const fd = new FormData(e.currentTarget);
          const email = String(fd.get("email") || "");
          const name = String(fd.get("name") || "");
          if (!email) return;
          await signIn(email, name || undefined);
          router.push(next);
        }}
      >
        {mode === "signup" && (
          <input
            name="name"
            required
            placeholder="Full name"
            className="w-full rounded-xl border border-stone-200 px-4 py-3 dark:border-stone-700 dark:bg-stone-900"
          />
        )}
        <input
          name="email"
          type="email"
          required
          placeholder="Email"
          className="w-full rounded-xl border border-stone-200 px-4 py-3 dark:border-stone-700 dark:bg-stone-900"
        />
        <button
          type="submit"
          className="w-full rounded-full bg-stone-900 py-3 text-sm font-semibold text-white dark:bg-white dark:text-stone-900"
        >
          {mode === "signin" ? "Sign in" : "Create account"}
        </button>
      </form>

      <div className="mt-8">
        <p className="text-center text-xs uppercase tracking-wide text-stone-400">Or continue as a writer</p>
        <div className="mt-4 grid gap-2">
          {authors.slice(0, 3).map((a) => (
            <button
              key={a.id}
              type="button"
              onClick={async () => {
                await signIn(`${a.id}@techpulse.dev`, a.name);
                router.push(next);
              }}
              className="flex items-center gap-3 rounded-xl border border-stone-200 px-3 py-2 text-left hover:bg-stone-50 dark:border-stone-700 dark:hover:bg-stone-900"
            >
              <img src={a.avatar} alt="" className="h-8 w-8 rounded-full object-cover" />
              <span className="text-sm font-medium">{a.name}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
