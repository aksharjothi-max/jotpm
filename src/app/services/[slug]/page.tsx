import { notFound } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ServiceFaqs } from "@/components/services/ServiceFaqs";
import { getService, services } from "@/data/services";
import { servicePages } from "@/data/servicePages";
import { createPageMetadata } from "@/lib/metadata";
import type { ServiceSlug } from "@/types";

const slugs = services.map((service) => service.slug);

export function generateStaticParams() {
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return createPageMetadata({
    title: service.name,
    description: service.summary,
    path: service.href,
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!slugs.includes(slug as ServiceSlug)) notFound();
  const service = getService(slug);
  const page = servicePages[slug as ServiceSlug];
  if (!service || !page) notFound();

  const layout = slug;

  return (
    <>
      <section
        className={
          layout === "business-consulting"
            ? "border-b border-line bg-[linear-gradient(90deg,rgba(185,164,126,0.08)_0,transparent_42%)] py-20 lg:py-28"
            : layout === "data-analytics"
              ? "border-b border-line bg-slate py-20 lg:py-28"
              : layout === "digital-development"
                ? "border-b border-line bg-light py-20 text-navy lg:py-28"
                : "border-b border-line py-20 lg:py-28"
        }
      >
        <Container
          className={
            layout === "digital-development"
              ? "grid gap-10 lg:grid-cols-[1.1fr_0.9fr]"
              : "max-w-3xl"
          }
        >
          <div>
            <Eyebrow tone={layout === "digital-development" ? "navy" : "gold"}>
              {page.heroEyebrow}
            </Eyebrow>
            <h1
              className={`mt-5 font-serif text-4xl leading-tight sm:text-5xl ${
                layout === "digital-development" ? "text-navy" : "text-paper"
              }`}
            >
              {page.heroTitle}
            </h1>
            <p
              className={`mt-6 text-lg leading-8 ${
                layout === "digital-development" ? "text-navy/70" : "text-mist"
              }`}
            >
              {page.heroBody}
            </p>
          </div>
          {layout === "digital-development" ? (
            <div className="border border-navy/15 bg-white p-6">
              <p className="text-xs uppercase tracking-[0.16em] text-navy/45">
                Site must do
              </p>
              <ul className="mt-4 space-y-3 text-sm leading-7">
                <li>Explain the offer without jargon.</li>
                <li>Give a visitor a next step.</li>
                <li>Hand the inquiry to a real operating process.</li>
                <li>Stay maintainable after launch.</li>
              </ul>
            </div>
          ) : null}
        </Container>
      </section>

      {layout === "business-consulting" ? (
        <section className="bg-light py-20 text-navy">
          <Container>
            <h2 className="font-serif text-3xl">{page.challengesTitle}</h2>
            <div className="mt-10 space-y-0">
              {page.challenges.map((item, index) => (
                <article
                  key={item.title}
                  className="grid gap-6 border-t border-navy/10 py-10 lg:grid-cols-[4rem_20rem_1fr]"
                >
                  <span className="font-mono text-gold">{String(index + 1).padStart(2, "0")}</span>
                  <h3 className="font-serif text-2xl">{item.title}</h3>
                  <p className="text-navy/70 leading-7">{item.body}</p>
                </article>
              ))}
            </div>
          </Container>
        </section>
      ) : layout === "data-analytics" ? (
        <section className="py-20">
          <Container>
            <h2 className="font-serif text-3xl text-paper">{page.challengesTitle}</h2>
            <div className="mt-10 grid gap-px bg-line md:grid-cols-3">
              {page.challenges.map((item) => (
                <article key={item.title} className="bg-navy p-8">
                  <h3 className="font-serif text-2xl text-gold">{item.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-mist">{item.body}</p>
                </article>
              ))}
            </div>
          </Container>
        </section>
      ) : (
        <section className={layout === "digital-development" ? "py-20" : "bg-slate py-20"}>
          <Container className="grid gap-12 lg:grid-cols-2">
            <h2 className="font-serif text-3xl text-paper">{page.challengesTitle}</h2>
            <div className="space-y-8">
              {page.challenges.map((item) => (
                <article key={item.title}>
                  <h3 className="text-lg text-paper">{item.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-mist">{item.body}</p>
                </article>
              ))}
            </div>
          </Container>
        </section>
      )}

      <section className="border-y border-line py-20">
        <Container>
          <h2 className="font-serif text-3xl text-paper">Capabilities</h2>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {service.capabilities.map((item) => (
              <li
                key={item}
                className="border-l border-gold pl-4 text-sm leading-7 text-mist"
              >
                {item}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="bg-light py-20 text-navy">
        <Container>
          <h2 className="font-serif text-3xl">{page.usesTitle}</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {page.uses.map((item) => (
              <article key={item.title} className="bg-white p-6 shadow-[0_0_0_1px_rgba(16,28,44,0.08)]">
                <h3 className="font-serif text-2xl">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-navy/70">{item.body}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <h2 className="font-serif text-3xl text-paper">{page.methodTitle}</h2>
          <ol className="mt-10 grid gap-6 md:grid-cols-4">
            {page.method.map((item, index) => (
              <li key={item.title}>
                <span className="font-mono text-xs text-gold">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 font-serif text-xl text-paper">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-mist">{item.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="border-y border-line bg-slate py-16">
        <Container className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <Eyebrow>Demonstration</Eyebrow>
            <h2 className="mt-4 font-serif text-3xl text-paper">{page.demoTitle}</h2>
            <p className="mt-3 text-mist">{page.demoBody}</p>
          </div>
          <Button href={page.demoHref} variant="secondary">
            {page.demoLabel}
          </Button>
        </Container>
      </section>

      <section className="py-20">
        <Container width="narrow">
          <h2 className="mb-8 font-serif text-3xl text-paper">Questions</h2>
          <ServiceFaqs items={page.faqs} />
          <div className="mt-10">
            <Button href="/contact">Discuss this work</Button>
          </div>
        </Container>
      </section>
    </>
  );
}
