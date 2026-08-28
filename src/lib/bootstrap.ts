import { prisma } from "@/lib/prisma";
import { getSessionUserId } from "@/lib/session";
import {
  clapTotal,
  toArticle,
  toHighlight,
  toList,
  toNotification,
  toResponse,
  toUser,
} from "@/lib/serialize";

export async function loadBootstrap() {
  const userId = await getSessionUserId();
  const [articles, users, responses] = await Promise.all([
    prisma.article.findMany({
      include: { claps: true },
      orderBy: { publishedAt: "desc" },
    }),
    prisma.user.findMany({ orderBy: { name: "asc" } }),
    prisma.response.findMany({
      include: { author: true, claps: true },
      orderBy: { createdAt: "desc" },
    }),
  ]);

  const visibleArticles = articles.filter(
    (a) => a.status === "published" || a.authorId === userId
  );

  const clapTotals: Record<string, number> = {};
  for (const a of visibleArticles) clapTotals[a.id] = clapTotal(a);

  const user = userId ? users.find((u) => u.id === userId) ?? null : null;

  let clapsByUser: Record<string, number> = {};
  let bookmarks: string[] = [];
  let lists: ReturnType<typeof toList>[] = [];
  let followingAuthors: string[] = [];
  let followingTopics: typeof visibleArticles[number]["category"][] = [];
  let highlights: ReturnType<typeof toHighlight>[] = [];
  let notifications: ReturnType<typeof toNotification>[] = [];
  let responseClaps: Record<string, number> = {};

  if (user) {
    const [clapRows, bookmarkRows, listRows, follows, topics, highlightRows, notifRows, rClaps] =
      await Promise.all([
        prisma.clap.findMany({ where: { userId: user.id } }),
        prisma.bookmark.findMany({ where: { userId: user.id } }),
        prisma.readingList.findMany({
          where: { userId: user.id },
          include: { items: true },
          orderBy: { createdAt: "asc" },
        }),
        prisma.followAuthor.findMany({ where: { followerId: user.id } }),
        prisma.followTopic.findMany({ where: { userId: user.id } }),
        prisma.highlight.findMany({
          where: { userId: user.id },
          orderBy: { createdAt: "desc" },
        }),
        prisma.notification.findMany({
          where: { userId: user.id },
          orderBy: { createdAt: "desc" },
          take: 40,
        }),
        prisma.responseClap.findMany({ where: { userId: user.id } }),
      ]);

    clapsByUser = Object.fromEntries(clapRows.map((c) => [c.articleId, c.count]));
    bookmarks = bookmarkRows.map((b) => b.articleId);
    lists = listRows.map(toList);
    followingAuthors = follows.map((f) => f.followingId);
    followingTopics = topics.map((t) => t.topic);
    highlights = highlightRows.map(toHighlight);
    notifications = notifRows.map(toNotification);
    responseClaps = Object.fromEntries(rClaps.map((c) => [c.responseId, 1]));
  }

  return {
    user: user ? toUser(user) : null,
    users: users.map(toUser),
    articles: visibleArticles.map(toArticle),
    clapTotals,
    clapsByUser,
    bookmarks,
    lists,
    followingAuthors,
    followingTopics,
    responses: responses.map(toResponse),
    highlights,
    notifications,
    responseClaps,
  };
}
