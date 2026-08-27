import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getArticleBySlug, articles } from "@/data/articles";
import { getAuthorById } from "@/data/authors";
import { ArticleContent } from "@/components/ArticleContent";
import { CategoryPill } from "@/components/CategoryPill";
import { formatDate } from "@/lib/utils";

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return { title: "Article not found" };
  return {
    title: article.title,
    description: article.excerpt,
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const author = getAuthorById(article.authorId);

  return (
    <article>
      <div className="relative h-64 sm:h-80 lg:h-96">
        <img
          src={article.coverImage}
          alt={article.title}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
      </div>

      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <CategoryPill category={article.category} />

        <h1 className="mt-6 text-3xl font-bold tracking-tight text-stone-900 dark:text-stone-100 sm:text-4xl lg:text-5xl leading-tight">
          {article.title}
        </h1>

        {article.subtitle && (
          <p className="mt-4 text-xl text-stone-600 dark:text-stone-400 leading-relaxed">
            {article.subtitle}
          </p>
        )}

        <div className="mt-8 flex items-center justify-between border-b border-stone-200 pb-8 dark:border-stone-800">
          {author && (
            <Link href={`/author/${author.id}`} className="flex items-center gap-3 group">
              <img
                src={author.avatar}
                alt={author.name}
                className="h-12 w-12 rounded-full object-cover"
              />
              <div>
                <p className="font-semibold text-stone-900 group-hover:text-blue-600 dark:text-stone-100 dark:group-hover:text-blue-400 transition-colors">
                  {author.name}
                </p>
                <p className="text-sm text-stone-500">
                  {formatDate(article.publishedAt)} · {article.readingTime} min read
                </p>
              </div>
            </Link>
          )}
          <div className="flex gap-2">
            {article.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-stone-100 px-3 py-1 text-xs font-medium text-stone-600 dark:bg-stone-800 dark:text-stone-400"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-10">
          <ArticleContent content={article.content} />
        </div>

        {author && (
          <div className="mt-16 rounded-2xl border border-stone-200 bg-stone-50 p-6 dark:border-stone-800 dark:bg-stone-900">
            <div className="flex items-start gap-4">
              <img
                src={author.avatar}
                alt={author.name}
                className="h-16 w-16 rounded-full object-cover"
              />
              <div>
                <p className="text-sm text-stone-500 mb-1">Written by</p>
                <Link
                  href={`/author/${author.id}`}
                  className="text-lg font-semibold text-stone-900 hover:text-blue-600 dark:text-stone-100 dark:hover:text-blue-400"
                >
                  {author.name}
                </Link>
                <p className="mt-1 text-sm text-blue-600 dark:text-blue-400">{author.role}</p>
                <p className="mt-3 text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
                  {author.bio}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
