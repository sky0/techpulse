import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-stone-200 bg-stone-50 dark:border-stone-800 dark:bg-stone-900">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-violet-600 text-white font-bold text-sm">
                TP
              </div>
              <span className="text-lg font-semibold text-stone-900 dark:text-stone-100">
                TechPulse
              </span>
            </div>
            <p className="text-sm text-stone-600 dark:text-stone-400 max-w-md">
              Deep technical writing for engineers, builders, and curious minds.
              No fluff — just the ideas shaping how we build software.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-stone-900 dark:text-stone-100 mb-3">
              Topics
            </h3>
            <ul className="space-y-2 text-sm text-stone-600 dark:text-stone-400">
              <li><Link href="/category/ai" className="hover:text-blue-600 dark:hover:text-blue-400">AI & ML</Link></li>
              <li><Link href="/category/frontend" className="hover:text-blue-600 dark:hover:text-blue-400">Frontend</Link></li>
              <li><Link href="/category/backend" className="hover:text-blue-600 dark:hover:text-blue-400">Backend</Link></li>
              <li><Link href="/category/devops" className="hover:text-blue-600 dark:hover:text-blue-400">DevOps</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-stone-900 dark:text-stone-100 mb-3">
              Company
            </h3>
            <ul className="space-y-2 text-sm text-stone-600 dark:text-stone-400">
              <li><Link href="/explore" className="hover:text-blue-600 dark:hover:text-blue-400">Explore</Link></li>
              <li><Link href="/write" className="hover:text-blue-600 dark:hover:text-blue-400">Write</Link></li>
              <li><Link href="/me/library" className="hover:text-blue-600 dark:hover:text-blue-400">Library</Link></li>
              <li><Link href="/signin" className="hover:text-blue-600 dark:hover:text-blue-400">Sign in</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-stone-200 dark:border-stone-800 text-sm text-stone-500 dark:text-stone-500">
          © 2026 TechPulse. Built for the tech community.
        </div>
      </div>
    </footer>
  );
}
