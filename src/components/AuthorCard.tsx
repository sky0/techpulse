import Link from "next/link";
import type { Author } from "@/types";
import { getArticlesByAuthor } from "@/data/articles";

interface AuthorCardProps {
  author: Author;
  expanded?: boolean;
}

export function AuthorCard({ author, expanded = false }: AuthorCardProps) {
  const articleCount = getArticlesByAuthor(author.id).length;

  if (expanded) {
    return (
      <div className="rounded-2xl border border-stone-200 bg-stone-50 p-6 dark:border-stone-800 dark:bg-stone-900">
        <div className="flex items-start gap-4">
          <img
            src={author.avatar}
            alt={author.name}
            className="h-16 w-16 rounded-full object-cover"
          />
          <div>
            <Link
              href={`/author/${author.id}`}
              className="text-lg font-semibold text-stone-900 hover:text-blue-600 dark:text-stone-100 dark:hover:text-blue-400"
            >
              {author.name}
            </Link>
            <p className="text-sm text-blue-600 dark:text-blue-400">{author.role}</p>
            <p className="mt-2 text-sm text-stone-600 dark:text-stone-400">
              {author.bio}
            </p>
            <p className="mt-3 text-xs text-stone-500">
              {articleCount} article{articleCount !== 1 ? "s" : ""} published
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <Link
      href={`/author/${author.id}`}
      className="flex items-center gap-3 group"
    >
      <img
        src={author.avatar}
        alt={author.name}
        className="h-10 w-10 rounded-full object-cover"
      />
      <div>
        <p className="text-sm font-medium text-stone-900 group-hover:text-blue-600 dark:text-stone-100 dark:group-hover:text-blue-400 transition-colors">
          {author.name}
        </p>
        <p className="text-xs text-stone-500">{author.role}</p>
      </div>
    </Link>
  );
}
