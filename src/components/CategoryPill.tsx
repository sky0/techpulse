import Link from "next/link";
import type { Category } from "@/types";
import { CATEGORY_LABELS, CATEGORY_COLORS } from "@/types";

interface CategoryPillProps {
  category: Category;
  active?: boolean;
  href?: string;
}

export function CategoryPill({ category, active = false, href }: CategoryPillProps) {
  const className = `inline-flex items-center rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${
    active
      ? "bg-blue-600 text-white"
      : `${CATEGORY_COLORS[category]} hover:opacity-80`
  }`;

  if (href) {
    return (
      <Link href={href} className={className}>
        {CATEGORY_LABELS[category]}
      </Link>
    );
  }

  return <span className={className}>{CATEGORY_LABELS[category]}</span>;
}

export function CategoryFilter({ activeCategory }: { activeCategory?: Category }) {
  const categories: Category[] = [
    "ai",
    "frontend",
    "backend",
    "devops",
    "security",
    "mobile",
    "data",
  ];

  return (
    <div className="flex flex-wrap gap-2">
      <Link
        href="/explore"
        className={`inline-flex items-center rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${
          !activeCategory
            ? "bg-blue-600 text-white"
            : "bg-stone-100 text-stone-600 hover:bg-stone-200 dark:bg-stone-800 dark:text-stone-400 dark:hover:bg-stone-700"
        }`}
      >
        All
      </Link>
      {categories.map((cat) => (
        <CategoryPill
          key={cat}
          category={cat}
          active={activeCategory === cat}
          href={`/category/${cat}`}
        />
      ))}
    </div>
  );
}
