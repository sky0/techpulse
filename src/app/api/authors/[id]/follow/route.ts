import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUserId } from "@/lib/session";

export async function POST(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const userId = await getSessionUserId();
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id: followingId } = await params;
  if (userId === followingId) {
    return NextResponse.json({ error: "Cannot follow yourself" }, { status: 400 });
  }

  const existing = await prisma.followAuthor.findUnique({
    where: { followerId_followingId: { followerId: userId, followingId } },
  });

  if (existing) {
    await prisma.followAuthor.delete({
      where: { followerId_followingId: { followerId: userId, followingId } },
    });
    return NextResponse.json({ following: false });
  }

  await prisma.followAuthor.create({
    data: { followerId: userId, followingId },
  });
  const author = await prisma.user.findUnique({ where: { id: followingId } });
  await prisma.notification.create({
    data: {
      userId,
      type: "follow",
      text: `You followed ${author?.name ?? "a writer"}. Their new stories will appear in Following.`,
      href: `/author/${followingId}`,
    },
  });
  return NextResponse.json({ following: true });
}
