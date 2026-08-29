import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUserId } from "@/lib/session";

export async function POST(req: Request) {
  const userId = await getSessionUserId();
  if (!userId) return NextResponse.json({ ok: true });
  const { articleId } = (await req.json()) as { articleId?: string };
  if (!articleId) return NextResponse.json({ error: "Missing" }, { status: 400 });
  await prisma.readingHistory.upsert({
    where: { userId_articleId: { userId, articleId } },
    update: { readAt: new Date() },
    create: { userId, articleId },
  });
  return NextResponse.json({ ok: true });
}
