"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useStore } from "@/lib/store";
import Link from "next/link";

export default function SettingsPage() {
  const { user, updateProfile, ready } = useStore();
  const router = useRouter();
  const [name, setName] = useState("");
  const [bio, setBio] = useState("");
  const [role, setRole] = useState("");
  const [showActivity, setShowActivity] = useState(true);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (ready && !user) router.replace("/signin?next=/settings");
    if (user) {
      setName(user.name);
      setBio(user.bio);
      setRole(user.role);
      setShowActivity(user.showActivity !== false);
    }
  }, [ready, user, router]);

  if (!user) return null;

  return (
    <div className="mx-auto max-w-lg px-4 py-12">
      <h1 className="text-3xl font-bold">Settings</h1>
      <form
        className="mt-8 space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
          updateProfile({ name, bio, role, showActivity });
          setSaved(true);
          setTimeout(() => setSaved(false), 1500);
        }}
      >
        <label className="block text-sm">
          Display name
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1 w-full rounded-lg border border-stone-200 px-3 py-2 dark:border-stone-700 dark:bg-stone-900"
          />
        </label>
        <label className="block text-sm">
          Role / headline
          <input
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="mt-1 w-full rounded-lg border border-stone-200 px-3 py-2 dark:border-stone-700 dark:bg-stone-900"
          />
        </label>
        <label className="block text-sm">
          Bio
          <textarea
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            rows={4}
            className="mt-1 w-full rounded-lg border border-stone-200 px-3 py-2 dark:border-stone-700 dark:bg-stone-900"
          />
        </label>
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={showActivity}
            onChange={(e) => setShowActivity(e.target.checked)}
          />
          Show claps, highlights, and responses on my profile
        </label>
        <button type="submit" className="rounded-full bg-green-700 px-5 py-2 text-sm text-white">
          {saved ? "Saved" : "Save"}
        </button>
      </form>
      <p className="mt-8 text-sm text-stone-500">
        Membership: {user.isMember ? "Member" : "Not a member"} —{" "}
        <Link href="/membership" className="text-green-700 hover:underline">
          Manage
        </Link>
      </p>
    </div>
  );
}
