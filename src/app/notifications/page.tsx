"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useStore } from "@/lib/store";
import { formatRelative } from "@/lib/utils";

export default function NotificationsPage() {
  const { notifications, markNotificationsRead } = useStore();

  useEffect(() => {
    markNotificationsRead();
  }, [markNotificationsRead]);

  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-bold">Notifications</h1>
      <ul className="mt-8 divide-y divide-stone-200 dark:divide-stone-800">
        {notifications.length === 0 && (
          <li className="py-12 text-center text-stone-500">You&apos;re all caught up.</li>
        )}
        {notifications.map((n) => (
          <li key={n.id} className="py-4">
            <Link href={n.href} className="block hover:text-green-700">
              <p className="text-sm">{n.text}</p>
              <p className="mt-1 text-xs text-stone-400">{formatRelative(n.createdAt)}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
