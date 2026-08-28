import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUserId } from "@/lib/session";
import { toResponse } from "@/lib/serialize";

export async function POST(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const userId = await getSessionUserId();
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id: articleId } = await params;
  const { body } = (await req.json()) as { body?: string };
  if (!body?.trim()) {
    return NextResponse.json({ error: "Empty" }, { status: 400 });
  }

  const created = await prisma.response.create({
    data: {
      id: `r-${crypto.randomUUID().slice(0, 8)}`,
      articleId,
      authorId: userId,
      body: body.trim(),
    },
    include: { author: true, claps: true },
  });

  return NextResponse.json({ response: toResponse(created) });
}
