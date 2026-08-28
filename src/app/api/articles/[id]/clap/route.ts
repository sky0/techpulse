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

  const current = await prisma.clap.findUnique({
    where: { userId_articleId: { userId, articleId } },
  });
  if (current && current.count >= 50) {
    return NextResponse.json({ count: current.count });
  }

  const clap = await prisma.clap.upsert({
    where: { userId_articleId: { userId, articleId } },
    update: { count: { increment: 1 } },
    create: { userId, articleId, count: 1 },
  });

  return NextResponse.json({ count: clap.count });
}
