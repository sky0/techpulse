import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUserId } from "@/lib/session";

export async function POST(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const userId = await getSessionUserId();
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id: authorId } = await params;
  if (userId === authorId) {
    return NextResponse.json({ error: "Cannot mute yourself" }, { status: 400 });
  }
  const existing = await prisma.muteAuthor.findUnique({
    where: { userId_authorId: { userId, authorId } },
  });
  if (existing) {
    await prisma.muteAuthor.delete({ where: { userId_authorId: { userId, authorId } } });
    return NextResponse.json({ muted: false });
  }
  await prisma.muteAuthor.create({ data: { userId, authorId } });
  return NextResponse.json({ muted: true });
}
