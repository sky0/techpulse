export type Category =
  | "ai"
  | "frontend"
  | "backend"
  | "devops"
  | "security"
  | "mobile"
  | "data";

export interface Author {
  id: string;
  name: string;
  bio: string;
  avatar: string;
  role: string;
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  excerpt: string;
  content: string;
  coverImage: string;
  category: Category;
  tags: string[];
  authorId: string;
  publishedAt: string;
  readingTime: number;
  featured?: boolean;
}

export const CATEGORY_LABELS: Record<Category, string> = {
  ai: "AI & ML",
  frontend: "Frontend",
  backend: "Backend",
  devops: "DevOps",
  security: "Security",
  mobile: "Mobile",
  data: "Data Science",
};

export const CATEGORY_COLORS: Record<Category, string> = {
  ai: "bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-300",
  frontend: "bg-sky-100 text-sky-700 dark:bg-sky-900/40 dark:text-sky-300",
  backend: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300",
  devops: "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300",
  security: "bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300",
  mobile: "bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300",
  data: "bg-teal-100 text-teal-700 dark:bg-teal-900/40 dark:text-teal-300",
};
