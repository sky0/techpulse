import { Hero } from "@/components/Hero";
import { HomeFeed } from "@/components/HomeFeed";
import { AuthorCard } from "@/components/AuthorCard";
import { authors } from "@/data/authors";

export default function HomePage() {
  return (
    <>
      <Hero />
      <HomeFeed />
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="text-2xl font-bold tracking-tight text-stone-900 dark:text-stone-100">
          Writers
        </h2>
        <p className="mt-2 text-stone-600 dark:text-stone-400">
          Practitioners sharing what they learn in production.
        </p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {authors.slice(0, 3).map((author) => (
            <AuthorCard key={author.id} author={author} expanded />
          ))}
        </div>
      </section>
    </>
  );
}
