import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUserId } from "@/lib/session";

export async function POST(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const userId = await getSessionUserId();
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id: articleId } = await params;

  const existing = await prisma.bookmark.findUnique({
    where: { userId_articleId: { userId, articleId } },
  });

  const defaultList = await prisma.readingList.findFirst({
    where: { userId, name: "Reading list" },
  });

  if (existing) {
    await prisma.bookmark.delete({
      where: { userId_articleId: { userId, articleId } },
    });
    if (defaultList) {
      await prisma.readingListItem.deleteMany({
        where: { listId: defaultList.id, articleId },
      });
    }
    return NextResponse.json({ bookmarked: false });
  }

  await prisma.bookmark.create({ data: { userId, articleId } });
  if (defaultList) {
    await prisma.readingListItem.upsert({
      where: { listId_articleId: { listId: defaultList.id, articleId } },
      update: {},
      create: { listId: defaultList.id, articleId },
    });
  }
  return NextResponse.json({ bookmarked: true });
}
