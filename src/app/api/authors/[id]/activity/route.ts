import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUserId } from "@/lib/session";
import { toArticle, toHighlight, toResponse } from "@/lib/serialize";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const viewer = await getSessionUserId();
  const profile = await prisma.user.findUnique({ where: { id } });
  if (!profile) return NextResponse.json({ error: "Not found" }, { status: 404 });
  if (!profile.showActivity && viewer !== id) {
    return NextResponse.json({ hidden: true, claps: [], highlights: [], responses: [] });
  }

  const [claps, highlights, responses] = await Promise.all([
    prisma.clap.findMany({
      where: { userId: id },
      include: { article: true },
      orderBy: { articleId: "asc" },
    }),
    prisma.highlight.findMany({
      where: { userId: id },
      orderBy: { createdAt: "desc" },
      take: 30,
    }),
    prisma.response.findMany({
      where: { authorId: id },
      include: { author: true, claps: true },
      orderBy: { createdAt: "desc" },
      take: 30,
    }),
  ]);

  return NextResponse.json({
    hidden: false,
    claps: claps.map((c) => ({ count: c.count, article: toArticle(c.article) })),
    highlights: highlights.map(toHighlight),
    responses: responses.map(toResponse),
  });
}
