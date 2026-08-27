import type { Author } from "@/types";

export const authors: Author[] = [
  {
    id: "sarah-chen",
    name: "Sarah Chen",
    bio: "Staff engineer exploring the intersection of distributed systems and developer experience. Previously at Stripe and Cloudflare.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop",
    role: "Staff Engineer",
  },
  {
    id: "marcus-rivera",
    name: "Marcus Rivera",
    bio: "ML researcher turned product engineer. Writing about practical AI, LLM tooling, and what actually ships in production.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop",
    role: "AI Engineer",
  },
  {
    id: "elena-volkov",
    name: "Elena Volkov",
    bio: "Security architect with 12 years in infosec. Passionate about making security accessible without the FUD.",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop",
    role: "Security Architect",
  },
  {
    id: "james-okonkwo",
    name: "James Okonkwo",
    bio: "Frontend lead who believes the web should be fast, accessible, and delightful. React, CSS, and design systems.",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop",
    role: "Frontend Lead",
  },
  {
    id: "priya-nair",
    name: "Priya Nair",
    bio: "Platform engineer building Kubernetes at scale. Kubernetes, Terraform, and the art of reliable infrastructure.",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&h=200&fit=crop",
    role: "Platform Engineer",
  },
];

export function getAuthorById(id: string): Author | undefined {
  return authors.find((a) => a.id === id);
}
