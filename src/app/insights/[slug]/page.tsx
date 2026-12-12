import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import { Container } from "@/components/ui/Container";
import { formatDate } from "@/lib/format";
import { getInsightBySlug, getPublishedInsights } from "@/lib/insights";
import { createPageMetadata } from "@/lib/metadata";

export function generateStaticParams() {
  const published = getPublishedInsights();
  if (published.length === 0) {
    // Cache Components requires at least one param at build time.
    // The placeholder always 404s and is omitted from the sitemap.
    return [{ slug: "_" }];
  }
  return published.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getInsightBySlug(slug);
  if (!article) return { robots: { index: false, follow: false } };
  return createPageMetadata({
    title: article.title,
    description: article.excerpt,
    path: `/insights/${article.slug}`,
  });
}

export default async function InsightArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getInsightBySlug(slug);
  if (!article) notFound();

  const related = getPublishedInsights()
    .filter(
      (item) => item.slug !== article.slug && item.category === article.category,
    )
    .slice(0, 3);

  return (
    <article className="py-20">
      <Container width="narrow">
        <p className="text-xs uppercase tracking-[0.16em] text-gold">
          {article.category} · {formatDate(article.date)} ·{" "}
          {article.readingTimeMinutes} min read
        </p>
        <h1 className="mt-4 font-serif text-4xl leading-tight text-paper">
          {article.title}
        </h1>
        <p className="mt-4 text-sm text-mist">By {article.author}</p>
        <div className="prose-jotpm mt-10 space-y-5 text-base leading-8 text-mist">
          <ReactMarkdown
            components={{
              h2: ({ children }) => (
                <h2 className="pt-4 font-serif text-2xl text-paper">{children}</h2>
              ),
              h3: ({ children }) => (
                <h3 className="pt-2 text-lg text-paper">{children}</h3>
              ),
              ul: ({ children }) => (
                <ul className="list-disc space-y-2 pl-5">{children}</ul>
              ),
              ol: ({ children }) => (
                <ol className="list-decimal space-y-2 pl-5">{children}</ol>
              ),
              strong: ({ children }) => (
                <strong className="font-medium text-paper">{children}</strong>
              ),
              p: ({ children }) => <p>{children}</p>,
            }}
          >
            {article.content}
          </ReactMarkdown>
        </div>
        {article.sources.length > 0 ? (
          <section className="mt-12 border-t border-line pt-8">
            <h2 className="text-sm uppercase tracking-[0.16em] text-gold">
              References
            </h2>
            <ul className="mt-4 space-y-2 text-sm text-mist">
              {article.sources.map((source) => (
                <li key={source}>{source}</li>
              ))}
            </ul>
          </section>
        ) : null}
        {related.length > 0 ? (
          <section className="mt-12">
            <h2 className="text-sm uppercase tracking-[0.16em] text-gold">
              Related
            </h2>
            <ul className="mt-4 space-y-3">
              {related.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={`/insights/${item.slug}`}
                    className="text-paper hover:text-gold"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </Container>
    </article>
  );
}
