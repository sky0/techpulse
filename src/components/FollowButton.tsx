"use client";

import { useRouter } from "next/navigation";
import { useStore } from "@/lib/store";
import type { Category } from "@/types";

export function FollowAuthorButton({ authorId, compact = false }: { authorId: string; compact?: boolean }) {
  const { user, followingAuthors, toggleFollowAuthor } = useStore();
  const router = useRouter();
  const following = followingAuthors.includes(authorId);
  if (user?.id === authorId) return null;

  return (
    <button
      type="button"
      onClick={() => {
        if (!user) {
          router.push(`/signin?next=/author/${authorId}`);
          return;
        }
        toggleFollowAuthor(authorId);
      }}
      className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
        following
          ? "border border-stone-300 text-stone-700 hover:bg-stone-100 dark:border-stone-600 dark:text-stone-200"
          : "bg-green-700 text-white hover:bg-green-800"
      } ${compact ? "px-3 py-1 text-xs" : ""}`}
    >
      {following ? "Following" : "Follow"}
    </button>
  );
}

export function FollowPublicationButton({ publicationId }: { publicationId: string }) {
  const { user, followingPublications, toggleFollowPublication } = useStore();
  const router = useRouter();
  const following = followingPublications.includes(publicationId);

  return (
    <button
      type="button"
      onClick={() => {
        if (!user) {
          router.push("/signin");
          return;
        }
        toggleFollowPublication(publicationId);
      }}
      className={`rounded-full px-4 py-1.5 text-sm font-medium ${
        following
          ? "border border-stone-300 text-stone-700 dark:border-stone-600"
          : "bg-green-700 text-white hover:bg-green-800"
      }`}
    >
      {following ? "Following" : "Follow"}
    </button>
  );
}

export function FollowTopicButton({ topic }: { topic: Category }) {
  const { user, followingTopics, toggleFollowTopic } = useStore();
  const router = useRouter();
  const following = followingTopics.includes(topic);

  return (
    <button
      type="button"
      onClick={() => {
        if (!user) {
          router.push("/signin");
          return;
        }
        toggleFollowTopic(topic);
      }}
      className={`rounded-full px-3 py-1 text-xs font-medium ${
        following
          ? "bg-green-700 text-white"
          : "border border-stone-300 text-stone-600 hover:bg-stone-100 dark:border-stone-600"
      }`}
    >
      {following ? "Following" : "Follow"}
    </button>
  );
}
