import { prisma } from "@/lib/prisma";
import { getSessionUserId } from "@/lib/session";
import {
  clapTotal,
  toArticle,
  toHighlight,
  toList,
  toNotification,
  toPublication,
  toResponse,
  toUser,
} from "@/lib/serialize";

export async function loadBootstrap() {
  const userId = await getSessionUserId();
  const [articles, users, responses, publications] = await Promise.all([
    prisma.article.findMany({
      include: { claps: true },
      orderBy: { publishedAt: "desc" },
    }),
    prisma.user.findMany({ orderBy: { name: "asc" } }),
    prisma.response.findMany({
      include: { author: true, claps: true },
      orderBy: { createdAt: "desc" },
    }),
    prisma.publication.findMany({ include: { articles: { select: { id: true } } } }),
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
  let followingPublications: string[] = [];
  let mutedAuthors: string[] = [];
  let readingHistory: string[] = [];
  let followerCounts: Record<string, number> = {};
  let followingCounts: Record<string, number> = {};

  const [followerGroups, followingGroups] = await Promise.all([
    prisma.followAuthor.groupBy({ by: ["followingId"], _count: { followingId: true } }),
    prisma.followAuthor.groupBy({ by: ["followerId"], _count: { followerId: true } }),
  ]);
  followerCounts = Object.fromEntries(followerGroups.map((g) => [g.followingId, g._count.followingId]));
  followingCounts = Object.fromEntries(followingGroups.map((g) => [g.followerId, g._count.followerId]));

  if (user) {
    const [clapRows, bookmarkRows, listRows, follows, topics, highlightRows, notifRows, rClaps, pubFollows, mutes, history] =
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
        prisma.followPublication.findMany({ where: { userId: user.id } }),
        prisma.muteAuthor.findMany({ where: { userId: user.id } }),
        prisma.readingHistory.findMany({
          where: { userId: user.id },
          orderBy: { readAt: "desc" },
          take: 50,
        }),
      ]);

    clapsByUser = Object.fromEntries(clapRows.map((c) => [c.articleId, c.count]));
    bookmarks = bookmarkRows.map((b) => b.articleId);
    lists = listRows.map(toList);
    followingAuthors = follows.map((f) => f.followingId);
    followingTopics = topics.map((t) => t.topic);
    highlights = highlightRows.map(toHighlight);
    notifications = notifRows.map(toNotification);
    responseClaps = Object.fromEntries(rClaps.map((c) => [c.responseId, 1]));
    followingPublications = pubFollows.map((f) => f.publicationId);
    mutedAuthors = mutes.map((m) => m.authorId);
    readingHistory = history.map((h) => h.articleId);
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
    publications: publications.map(toPublication),
    followingPublications,
    mutedAuthors,
    readingHistory,
    followerCounts,
    followingCounts,
  };
}
