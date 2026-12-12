import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { InsightsIndex } from "@/components/insights/InsightsIndex";
import { getPublishedInsights } from "@/lib/insights";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Insights",
  description:
    "Notes on operations, measurement, digital work, and automation from JotPM Consulting.",
  path: "/insights",
});

export default function InsightsPage() {
  const published = getPublishedInsights();

  return (
    <section className="py-20">
      <Container>
        <Eyebrow>Insights</Eyebrow>
        <h1 className="mt-4 max-w-3xl font-serif text-4xl text-paper sm:text-5xl">
          Notes on how businesses actually operate.
        </h1>
        {published.length === 0 ? (
          <p className="mt-8 max-w-2xl text-lg leading-8 text-mist">
            Articles will appear here after editorial review.
          </p>
        ) : (
          <div className="mt-12">
            <InsightsIndex articles={published} />
          </div>
        )}
      </Container>
    </section>
  );
}
