import type { Metadata } from "next";
import { authors, getAuthorById } from "@/data/authors";
import { AuthorProfile } from "@/components/AuthorProfile";

interface AuthorPageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return authors.map((author) => ({ id: author.id }));
}

export async function generateMetadata({ params }: AuthorPageProps): Promise<Metadata> {
  const { id } = await params;
  const author = getAuthorById(id);
  return {
    title: author?.name ?? "Author",
    description: author?.bio,
  };
}

export default async function AuthorPage({ params }: AuthorPageProps) {
  const { id } = await params;
  return <AuthorProfile id={id} />;
}
