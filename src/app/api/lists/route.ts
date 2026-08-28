import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUserId } from "@/lib/session";
import { toList } from "@/lib/serialize";

export async function POST(req: Request) {
  const userId = await getSessionUserId();
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { name } = (await req.json()) as { name?: string };
  const list = await prisma.readingList.create({
    data: {
      userId,
      name: name?.trim() || "Untitled list",
    },
    include: { items: true },
  });
  return NextResponse.json({ list: toList(list) });
}
