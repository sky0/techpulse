import type { ResponseComment } from "@/types";

export const seedClaps: Record<string, number> = {
  "1": 1240,
  "2": 986,
  "3": 712,
  "4": 1543,
  "5": 834,
  "6": 421,
  "7": 1102,
  "8": 567,
};

export const seedResponses: ResponseComment[] = [
  {
    id: "r1",
    articleId: "1",
    authorId: "marcus-rivera",
    authorName: "Marcus Rivera",
    authorAvatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop",
    body: "The latency argument is what finally convinced our team. We rewrote a payment webhook consumer and p99 dropped from 40ms to 8ms with no GC pauses.",
    createdAt: "2026-08-21T10:00:00.000Z",
    claps: 42,
  },
  {
    id: "r2",
    articleId: "1",
    authorId: "priya-nair",
    authorName: "Priya Nair",
    authorAvatar:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&h=200&fit=crop",
    body: "I'd add that the real cost of C++ isn't bugs — it's the hiring pool. Rust still has a smaller talent market, but the people who know it tend to ship safer systems.",
    createdAt: "2026-08-22T14:20:00.000Z",
    claps: 18,
  },
  {
    id: "r3",
    articleId: "2",
    authorId: "sarah-chen",
    authorName: "Sarah Chen",
    authorAvatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop",
    body: "Semantic caching saved us more than model routing. Start there before you over-engineer fallback chains.",
    createdAt: "2026-08-19T08:12:00.000Z",
    claps: 67,
  },
  {
    id: "r4",
    articleId: "4",
    authorId: "elena-volkov",
    authorName: "Elena Volkov",
    authorAvatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop",
    body: "The islands framing clicked for me. RSC isn't 'React on the server' — it's a composition boundary.",
    createdAt: "2026-08-13T16:45:00.000Z",
    claps: 29,
  },
];
