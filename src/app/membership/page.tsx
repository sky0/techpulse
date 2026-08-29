"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { useStore } from "@/lib/store";

export default function MembershipPage() {
  const { user, updateProfile } = useStore();
  const router = useRouter();

  return (
    <div className="mx-auto max-w-2xl px-4 py-16 text-center sm:px-6">
      <p className="text-sm font-medium uppercase tracking-wide text-green-700">TechPulse Membership</p>
      <h1 className="mt-3 text-4xl font-bold tracking-tight">Read every story. Support writers.</h1>
      <p className="mt-4 text-stone-600 dark:text-stone-400">
        Members-only stories unlock with a free demo membership. There is no billing in this
        environment — it mirrors Medium&apos;s members-only gate, not Partner Program payouts.
      </p>
      <ul className="mx-auto mt-8 max-w-md space-y-2 text-left text-sm text-stone-600 dark:text-stone-400">
        <li>Read members-only technical stories</li>
        <li>Keep your library, highlights, and history</li>
        <li>Follow writers, topics, and publications</li>
      </ul>
      {user?.isMember ? (
        <p className="mt-10 font-medium text-green-700">You are a member. Enjoy every story.</p>
      ) : user ? (
        <button
          type="button"
          onClick={() => {
            updateProfile({ isMember: true });
            router.push("/");
          }}
          className="mt-10 rounded-full bg-stone-900 px-6 py-3 text-sm font-medium text-white dark:bg-white dark:text-stone-900"
        >
          Become a member (free demo)
        </button>
      ) : (
        <Link
          href="/signin?next=/membership"
          className="mt-10 inline-block rounded-full bg-stone-900 px-6 py-3 text-sm font-medium text-white"
        >
          Sign in to join
        </Link>
      )}
    </div>
  );
}
