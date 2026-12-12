import { InsightsIndex } from "@/components/insights/InsightsIndex";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { getInsightArticles, getPublishedInsights } from "@/lib/insights";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Insights",
  description:
    "Editorial notes on operations, measurement, digital work, and automation. Articles are unpublished drafts until reviewed.",
  path: "/insights",
});

export default function InsightsPage() {
  const published = getPublishedInsights();
  const drafts = getInsightArticles().filter((article) => article.status === "draft");

  return (
    <section className="py-20">
      <Container>
        <Eyebrow>Insights</Eyebrow>
        <h1 className="mt-4 max-w-3xl font-serif text-4xl text-paper sm:text-5xl">
          Notes on how businesses actually operate.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-mist">
          This publication system supports draft and published states, categories,
          reading time, and references. No article is published until it is
          reviewed. Private research and prospect information are not stored here.
        </p>
        {published.length === 0 ? (
          <p className="mt-8 border border-gold/40 bg-gold/10 px-4 py-3 text-sm text-gold">
            There are currently no published articles. The pieces below are
            unpublished drafts for internal review.
          </p>
        ) : null}
        <div className="mt-12">
          <InsightsIndex articles={drafts} />
        </div>
      </Container>
    </section>
  );
}
