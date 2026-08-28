import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUserId } from "@/lib/session";
import { toHighlight } from "@/lib/serialize";

export async function POST(req: Request) {
  const userId = await getSessionUserId();
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { articleId, text, note } = (await req.json()) as {
    articleId?: string;
    text?: string;
    note?: string;
  };
  if (!articleId || !text?.trim()) {
    return NextResponse.json({ error: "Invalid" }, { status: 400 });
  }
  const highlight = await prisma.highlight.create({
    data: { userId, articleId, text: text.trim(), note: note ?? "" },
  });
  return NextResponse.json({ highlight: toHighlight(highlight) });
}
