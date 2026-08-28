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

  console.log(
    `Seeded ${authors.length} writers, ${articles.length} articles, ${seedResponses.length} responses.`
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
