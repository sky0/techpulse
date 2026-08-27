export function ArticleContent({ content }: { content: string }) {
  return (
    <div
      className="article-content prose prose-stone prose-lg max-w-none dark:prose-invert
        prose-headings:font-semibold prose-headings:tracking-tight
        prose-h2:mt-10 prose-h2:mb-4 prose-h2:text-2xl
        prose-p:leading-relaxed prose-p:text-stone-700 dark:prose-p:text-stone-300
        prose-a:text-blue-600 prose-a:no-underline hover:prose-a:underline"
      dangerouslySetInnerHTML={{ __html: content }}
    />
  );
}
