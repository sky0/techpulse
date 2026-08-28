import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUserId } from "@/lib/session";
import { toArticle } from "@/lib/serialize";
import { estimateReadingTime, slugify, textToHtml } from "@/lib/utils";
import type { Category } from "@/types";

export async function POST(req: Request) {
  const userId = await getSessionUserId();
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const input = (await req.json()) as {
    id?: string;
    title: string;
    subtitle: string;
    content: string;
    category: Category;
    tags: string;
    coverImage: string;
    membersOnly: boolean;
    status: "draft" | "published";
  };

  const content = textToHtml(input.content);
  const excerpt =
    input.subtitle || content.replace(/<[^>]+>/g, " ").trim().slice(0, 180);
  const tags = (input.tags || "")
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);
  const payload = {
    title: input.title.trim() || "Untitled",
    subtitle: input.subtitle?.trim() ?? "",
    excerpt,
    content,
    coverImage:
      input.coverImage?.trim() ||
      "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200&h=600&fit=crop",
    category: input.category,
    tags,
    readingTime: estimateReadingTime(content),
    status: input.status ?? "draft",
    membersOnly: Boolean(input.membersOnly),
  };

  const existing = input.id
    ? await prisma.article.findUnique({ where: { id: input.id } })
    : null;

  if (existing && existing.authorId !== userId) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const article = existing
    ? await prisma.article.update({ where: { id: existing.id }, data: payload })
    : await prisma.article.create({
        data: {
          id: `a-${crypto.randomUUID().slice(0, 8)}`,
          slug: `${slugify(input.title) || "untitled"}-${Date.now().toString(36)}`,
          authorId: userId,
          ...payload,
        },
      });

  if (input.status === "published") {
    await prisma.notification.create({
      data: {
        userId,
        type: "publish",
        text: `Your story “${article.title}” is live.`,
        href: `/article/${article.slug}`,
      },
    });
  }

  return NextResponse.json({ article: toArticle(article) });
}
