import type {
  Article as DbArticle,
  Notification as DbNotification,
  Response as DbResponse,
  User as DbUser,
} from "@prisma/client";
import type {
  AppNotification,
  Article,
  Author,
  Highlight,
  ReadingList,
  ResponseComment,
  User,
} from "@/types";

export function toUser(u: DbUser): User {
  return {
    id: u.id,
    email: u.email,
    name: u.name,
    bio: u.bio,
    avatar: u.avatar,
    role: u.role,
    showActivity: u.showActivity,
    isMember: u.isMember,
  };
}

export function toAuthor(u: DbUser): Author {
  return {
    id: u.id,
    name: u.name,
    bio: u.bio,
    avatar: u.avatar,
    role: u.role,
  };
}

export function toArticle(
  a: DbArticle & { claps?: { count: number }[] }
): Article {
  return {
    id: a.id,
    slug: a.slug,
    title: a.title,
    subtitle: a.subtitle,
    excerpt: a.excerpt,
    content: a.content,
    coverImage: a.coverImage,
    category: a.category,
    tags: a.tags,
    authorId: a.authorId,
    publishedAt: a.publishedAt.toISOString(),
    readingTime: a.readingTime,
    featured: a.featured,
    status: a.status,
    membersOnly: a.membersOnly,
    publicationId: a.publicationId,
  };
}

export function clapTotal(article: {
  clapSeed: number;
  claps: { count: number }[];
}): number {
  return article.clapSeed + article.claps.reduce((sum, c) => sum + c.count, 0);
}

export function toResponse(
  r: DbResponse & { author: DbUser; claps: { userId: string }[] }
): ResponseComment {
  return {
    id: r.id,
    articleId: r.articleId,
    authorId: r.authorId,
    authorName: r.author.name,
    authorAvatar: r.author.avatar,
    body: r.body,
    createdAt: r.createdAt.toISOString(),
    claps: r.claps.length,
  };
}

export function toHighlight(h: {
  id: string;
  articleId: string;
  text: string;
  note: string;
  createdAt: Date;
}): Highlight {
  return {
    id: h.id,
    articleId: h.articleId,
    text: h.text,
    note: h.note,
    createdAt: h.createdAt.toISOString(),
  };
}

export function toList(list: {
  id: string;
  name: string;
  createdAt: Date;
  items: { articleId: string }[];
}): ReadingList {
  return {
    id: list.id,
    name: list.name,
    createdAt: list.createdAt.toISOString(),
    articleIds: list.items.map((i) => i.articleId),
    isPublic: Boolean((list as { isPublic?: boolean }).isPublic),
  };
}

export function toPublication(p: {
  id: string;
  slug: string;
  name: string;
  description: string;
  coverImage: string;
  editorId: string;
  articles: { id: string }[];
}): import("@/types").Publication {
  return {
    id: p.id,
    slug: p.slug,
    name: p.name,
    description: p.description,
    coverImage: p.coverImage,
    editorId: p.editorId,
    articleIds: p.articles.map((a) => a.id),
  };
}

export function toNotification(n: DbNotification): AppNotification {
  return {
    id: n.id,
    type: n.type,
    text: n.text,
    href: n.href,
    read: n.read,
    createdAt: n.createdAt.toISOString(),
  };
}
