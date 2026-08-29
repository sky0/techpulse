"use client";

import { HomeFeed } from "@/components/HomeFeed";

export default function FollowingPage() {
  return (
    <div>
      <div className="mx-auto max-w-6xl px-4 pt-10 sm:px-6">
        <h1 className="text-3xl font-bold">Following</h1>
        <p className="mt-2 text-stone-500">Stories from writers, topics, and publications you follow.</p>
      </div>
      <HomeFeed initialTab="following" />
    </div>
  );
}
