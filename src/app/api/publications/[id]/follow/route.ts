import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUserId } from "@/lib/session";

export async function POST(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const userId = await getSessionUserId();
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id: publicationId } = await params;
  const existing = await prisma.followPublication.findUnique({
    where: { userId_publicationId: { userId, publicationId } },
  });
  if (existing) {
    await prisma.followPublication.delete({
      where: { userId_publicationId: { userId, publicationId } },
    });
    return NextResponse.json({ following: false });
  }
  await prisma.followPublication.create({ data: { userId, publicationId } });
  return NextResponse.json({ following: true });
}
