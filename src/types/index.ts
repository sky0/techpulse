export type Category =
  | "ai"
  | "frontend"
  | "backend"
  | "devops"
  | "security"
  | "mobile"
  | "data";

export type ArticleStatus = "draft" | "published";

export interface Author {
  id: string;
  name: string;
  bio: string;
  avatar: string;
  role: string;
}

export interface User extends Author {
  email: string;
  showActivity?: boolean;
  isMember?: boolean;
}

export interface Publication {
  id: string;
  slug: string;
  name: string;
  description: string;
  coverImage: string;
  editorId: string;
  articleIds: string[];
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
  status?: ArticleStatus;
  membersOnly?: boolean;
  publicationId?: string | null;
}

export interface ResponseComment {
  id: string;
  articleId: string;
  authorId: string;
  authorName: string;
  authorAvatar: string;
  body: string;
  createdAt: string;
  claps: number;
}

export interface Highlight {
  id: string;
  articleId: string;
  text: string;
  note: string;
  createdAt: string;
}

export interface ReadingList {
  id: string;
  name: string;
  articleIds: string[];
  createdAt: string;
  isPublic?: boolean;
}

export interface AppNotification {
  id: string;
  type: "follow" | "clap" | "response" | "publish" | "highlight";
  text: string;
  href: string;
  read: boolean;
  createdAt: string;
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

export const CATEGORIES: Category[] = [
  "ai",
  "frontend",
  "backend",
  "devops",
  "security",
  "mobile",
  "data",
];
