import { Hero } from "@/components/Hero";
import { ArticleCard } from "@/components/ArticleCard";
import { CategoryFilter } from "@/components/CategoryPill";
import { AuthorCard } from "@/components/AuthorCard";
import { articles, getFeaturedArticles } from "@/data/articles";
import { authors } from "@/data/authors";

export default function HomePage() {
  const featured = getFeaturedArticles();
  const recent = articles
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
    .slice(0, 6);

  return (
    <>
      <Hero />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="text-2xl font-bold tracking-tight text-stone-900 dark:text-stone-100">
          Featured
        </h2>
        <div className="mt-8 space-y-12">
          {featured.map((article) => (
            <ArticleCard key={article.id} article={article} featured />
          ))}
        </div>
      </section>

      <section className="border-t border-stone-200 bg-stone-50 dark:border-stone-800 dark:bg-stone-900/50">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-2xl font-bold tracking-tight text-stone-900 dark:text-stone-100">
              Latest stories
            </h2>
            <CategoryFilter />
          </div>
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {recent.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </div>
      </section>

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
