import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-lg px-4 py-24 text-center sm:px-6">
      <p className="text-6xl font-bold text-stone-200 dark:text-stone-800">404</p>
      <h1 className="mt-4 text-2xl font-bold text-stone-900 dark:text-stone-100">
        Page not found
      </h1>
      <p className="mt-2 text-stone-600 dark:text-stone-400">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-700 transition-colors"
      >
        Back to home
      </Link>
    </div>
  );
}
