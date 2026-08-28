import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUserId } from "@/lib/session";

export async function POST(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const userId = await getSessionUserId();
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id: listId } = await params;
  const { articleId } = (await req.json()) as { articleId?: string };
  if (!articleId) return NextResponse.json({ error: "Missing article" }, { status: 400 });

  const list = await prisma.readingList.findFirst({ where: { id: listId, userId } });
  if (!list) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const existing = await prisma.readingListItem.findUnique({
    where: { listId_articleId: { listId, articleId } },
  });
  if (existing) {
    await prisma.readingListItem.delete({
      where: { listId_articleId: { listId, articleId } },
    });
    return NextResponse.json({ added: false });
  }
  await prisma.readingListItem.create({ data: { listId, articleId } });
  return NextResponse.json({ added: true });
}
