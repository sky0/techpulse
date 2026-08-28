import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { setSessionUserId } from "@/lib/session";
import { toUser } from "@/lib/serialize";
import { authors } from "@/data/authors";

export async function POST(req: Request) {
  const body = (await req.json()) as { email?: string; name?: string };
  const email = body.email?.trim().toLowerCase();
  if (!email) {
    return NextResponse.json({ error: "Email required" }, { status: 400 });
  }

  const staff = authors.find(
    (a) =>
      email === `${a.id}@techpulse.dev` ||
      a.name.toLowerCase() === (body.name || "").toLowerCase()
  );

  let user = await prisma.user.findUnique({
    where: staff ? { id: staff.id } : { email },
  });

  if (!user) {
    user = await prisma.user.findUnique({ where: { email } });
  }

  if (!user) {
    const id = staff?.id ?? `user-${crypto.randomUUID().slice(0, 8)}`;
    user = await prisma.user.create({
      data: {
        id,
        email: staff ? `${staff.id}@techpulse.dev` : email,
        name: body.name?.trim() || staff?.name || email.split("@")[0],
        bio: staff?.bio ?? "Writer on TechPulse.",
        avatar:
          staff?.avatar ??
          `https://api.dicebear.com/9.x/initials/svg?seed=${encodeURIComponent(
            body.name || email
          )}`,
        role: staff?.role ?? "Member",
      },
    });
  } else if (body.name && user.role === "Member") {
    user = await prisma.user.update({
      where: { id: user.id },
      data: { name: body.name.trim() },
    });
  }

  const listCount = await prisma.readingList.count({ where: { userId: user.id } });
  if (listCount === 0) {
    await prisma.readingList.create({
      data: { id: `reading-list-${user.id}`, userId: user.id, name: "Reading list" },
    });
  }

  const notifCount = await prisma.notification.count({ where: { userId: user.id } });
  if (notifCount === 0) {
    await prisma.notification.create({
      data: {
        userId: user.id,
        type: "publish",
        text: "Welcome to TechPulse. Follow writers and topics to personalize your feed.",
        href: "/explore",
      },
    });
  }

  await setSessionUserId(user.id);
  return NextResponse.json({ user: toUser(user) });
}
