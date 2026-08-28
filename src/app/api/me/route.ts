import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUserId } from "@/lib/session";
import { toUser } from "@/lib/serialize";

export async function PATCH(req: Request) {
  const userId = await getSessionUserId();
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = (await req.json()) as { name?: string; bio?: string; role?: string };
  const user = await prisma.user.update({
    where: { id: userId },
    data: {
      ...(body.name != null ? { name: body.name } : {}),
      ...(body.bio != null ? { bio: body.bio } : {}),
      ...(body.role != null ? { role: body.role } : {}),
    },
  });
  return NextResponse.json({ user: toUser(user) });
}
