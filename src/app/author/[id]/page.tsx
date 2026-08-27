import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleCard } from "@/components/ArticleCard";
import { getArticlesByAuthor } from "@/data/articles";
import { authors, getAuthorById } from "@/data/authors";

interface AuthorPageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return authors.map((author) => ({ id: author.id }));
}

export async function generateMetadata({ params }: AuthorPageProps): Promise<Metadata> {
  const { id } = await params;
  const author = getAuthorById(id);
  if (!author) return { title: "Author not found" };
  return {
    title: author.name,
    description: author.bio,
  };
}

export default async function AuthorPage({ params }: AuthorPageProps) {
  const { id } = await params;
  const author = getAuthorById(id);
  if (!author) notFound();

  const authorArticles = getArticlesByAuthor(id);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="flex flex-col items-center text-center sm:flex-row sm:items-start sm:text-left gap-6">
        <img
          src={author.avatar}
          alt={author.name}
          className="h-24 w-24 rounded-full object-cover ring-4 ring-stone-100 dark:ring-stone-800"
        />
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-stone-900 dark:text-stone-100">
            {author.name}
          </h1>
          <p className="mt-1 text-lg text-blue-600 dark:text-blue-400">{author.role}</p>
          <p className="mt-4 max-w-2xl text-stone-600 dark:text-stone-400 leading-relaxed">
            {author.bio}
          </p>
          <p className="mt-4 text-sm text-stone-500">
            {authorArticles.length} article{authorArticles.length !== 1 ? "s" : ""} published
          </p>
        </div>
      </div>

      <div className="mt-12">
        <h2 className="text-xl font-semibold text-stone-900 dark:text-stone-100">
          Articles by {author.name}
        </h2>
        <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {authorArticles.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      </div>
    </div>
  );
}
