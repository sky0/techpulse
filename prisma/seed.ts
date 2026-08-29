import { PrismaClient } from "@prisma/client";
import { articles } from "../src/data/articles";
import { authors } from "../src/data/authors";
import { seedClaps, seedResponses } from "../src/data/seed";

const prisma = new PrismaClient();

async function main() {
  for (const author of authors) {
    await prisma.user.upsert({
      where: { id: author.id },
      update: {
        name: author.name,
        bio: author.bio,
        avatar: author.avatar,
        role: author.role,
      },
      create: {
        id: author.id,
        email: `${author.id}@techpulse.dev`,
        name: author.name,
        bio: author.bio,
        avatar: author.avatar,
        role: author.role,
      },
    });
  }

  for (const article of articles) {
    await prisma.article.upsert({
      where: { id: article.id },
      update: {
        slug: article.slug,
        title: article.title,
        subtitle: article.subtitle,
        excerpt: article.excerpt,
        content: article.content,
        coverImage: article.coverImage,
        category: article.category,
        tags: article.tags,
        authorId: article.authorId,
        publishedAt: new Date(article.publishedAt),
        readingTime: article.readingTime,
        featured: Boolean(article.featured),
        status: "published",
        clapSeed: seedClaps[article.id] ?? 0,
      },
      create: {
        id: article.id,
        slug: article.slug,
        title: article.title,
        subtitle: article.subtitle,
        excerpt: article.excerpt,
        content: article.content,
        coverImage: article.coverImage,
        category: article.category,
        tags: article.tags,
        authorId: article.authorId,
        publishedAt: new Date(article.publishedAt),
        readingTime: article.readingTime,
        featured: Boolean(article.featured),
        status: "published",
        clapSeed: seedClaps[article.id] ?? 0,
      },
    });
  }

  for (const response of seedResponses) {
    await prisma.response.upsert({
      where: { id: response.id },
      update: { body: response.body },
      create: {
        id: response.id,
        articleId: response.articleId,
        authorId: response.authorId,
        body: response.body,
        createdAt: new Date(response.createdAt),
      },
    });
  }

  await prisma.publication.upsert({
    where: { id: "systems-weekly" },
    update: { name: "Systems Weekly" },
    create: {
      id: "systems-weekly",
      slug: "systems-weekly",
      name: "Systems Weekly",
      description: "Infrastructure, Rust, Kubernetes, and the craft of reliable systems.",
      coverImage:
        "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200&h=600&fit=crop",
      editorId: "sarah-chen",
    },
  });
  await prisma.publication.upsert({
    where: { id: "the-ai-stack" },
    update: { name: "The AI Stack" },
    create: {
      id: "the-ai-stack",
      slug: "the-ai-stack",
      name: "The AI Stack",
      description: "Practical LLM engineering, evals, and data infrastructure.",
      coverImage:
        "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200&h=600&fit=crop",
      editorId: "marcus-rivera",
    },
  });
  await prisma.article.update({ where: { id: "1" }, data: { publicationId: "systems-weekly" } });
  await prisma.article.update({ where: { id: "5" }, data: { publicationId: "systems-weekly" } });
  await prisma.article.update({ where: { id: "2" }, data: { publicationId: "the-ai-stack" } });
  await prisma.article.update({ where: { id: "7" }, data: { publicationId: "the-ai-stack" } });
  await prisma.article.update({ where: { id: "8" }, data: { membersOnly: true } });

  console.log(
    `Seeded ${authors.length} writers, ${articles.length} articles, ${seedResponses.length} responses, 2 publications.`
  );
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
