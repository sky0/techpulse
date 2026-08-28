import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUserId } from "@/lib/session";

export async function POST(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const userId = await getSessionUserId();
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id: responseId } = await params;

  const existing = await prisma.responseClap.findUnique({
    where: { userId_responseId: { userId, responseId } },
  });
  if (existing) return NextResponse.json({ clapped: true });

  await prisma.responseClap.create({ data: { userId, responseId } });
  return NextResponse.json({ clapped: true });
}
