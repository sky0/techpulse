import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUserId } from "@/lib/session";
import type { Category } from "@/types";
import { CATEGORIES } from "@/types";

export async function POST(
  _req: Request,
  { params }: { params: Promise<{ topic: string }> }
) {
  const userId = await getSessionUserId();
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { topic } = await params;
  if (!CATEGORIES.includes(topic as Category)) {
    return NextResponse.json({ error: "Invalid topic" }, { status: 400 });
  }

  const existing = await prisma.followTopic.findUnique({
    where: { userId_topic: { userId, topic: topic as Category } },
  });
  if (existing) {
    await prisma.followTopic.delete({
      where: { userId_topic: { userId, topic: topic as Category } },
    });
    return NextResponse.json({ following: false });
  }
  await prisma.followTopic.create({
    data: { userId, topic: topic as Category },
  });
  return NextResponse.json({ following: true });
}
