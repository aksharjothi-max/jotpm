import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ApproachVisualization } from "@/components/home/ApproachVisualization";
import { HeroVisualization } from "@/components/home/HeroVisualization";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WorkPreviewCard } from "@/components/work/WorkPreviewCard";
import { site } from "@/config/site";
import { assessmentFocus } from "@/data/assessment";
import { businessProblems } from "@/data/problems";
import { services } from "@/data/services";
import { getFeaturedWork, workProjects } from "@/data/work";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: site.name,
  description: `${site.tagline} ${site.description}`,
  path: "/",
});

export default function HomePage() {
  const featured = getFeaturedWork();
  const additionalWork = workProjects.filter((project) => !project.featured);

  return (
    <>
      <section className="relative overflow-hidden border-b border-line">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(185,164,126,0.08),transparent_36%)]" />
        <Container width="wide" className="grid items-center gap-12 py-20 lg:grid-cols-[1.15fr_0.85fr] lg:py-28">
          <div>
            <Eyebrow>Strategy. Technology. Performance.</Eyebrow>
            <h1 className="mt-6 max-w-xl font-serif text-4xl leading-[1.05] tracking-tight text-paper sm:text-6xl">
              Better businesses. Smarter systems.
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-8 text-mist">
              JotPM Consulting helps small businesses strengthen operations,
              improve performance, and make better decisions through practical
              technology.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button href="/discuss-your-business">Discuss Your Business</Button>
              <Button href="#featured-work" variant="secondary">
                Explore Our Work
              </Button>
            </div>
          </div>
          <div className="flex justify-center lg:justify-end">
            <HeroVisualization />
          </div>
        </Container>
      </section>

      <section className="bg-light py-20 text-navy lg:py-28">
        <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <Eyebrow tone="navy">Company</Eyebrow>
          <div>
            <h2 className="font-serif text-4xl leading-tight tracking-tight">
              Business challenges require more than technology.
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-navy/70">
              JotPM starts by understanding how a business operates—how work
              moves, where information lives, and which constraints actually
              bind—before recommending a solution. The objective is not to sell
              unnecessary software. It is to identify practical improvements
              that a team can run, measure, and maintain.
            </p>
          </div>
        </Container>
      </section>

      <section className="border-y border-line py-20 lg:py-28">
        <Container>
          <SectionHeading
            eyebrow="Assessment"
            title="Start with how the business actually runs."
            body="Before recommending a solution, JotPM typically begins with a structured look at the current operation. This is how engagements start, not a separate service line."
          />
          <div className="mt-14 grid gap-8 md:grid-cols-2">
            {assessmentFocus.map((item, index) => (
              <article key={item.title} className="border-t border-gold/40 pt-5">
                <p className="font-mono text-sm text-gold">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-3 font-serif text-2xl text-paper">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-mist">{item.body}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section
        id="featured-work"
        className="scroll-mt-20 bg-light py-20 text-navy lg:py-28"
      >
        <Container>
          <SectionHeading
            tone="light"
            eyebrow="Featured work"
            title="Interactive demonstrations of practical systems."
            body="These concept projects show how a website, an operating view, and related tools can work. Each one uses synthetic data and is labeled as a demonstration."
          />
          <div className="mt-12 space-y-8">
            {featured.map((project) => (
              <WorkPreviewCard
                key={project.slug}
                project={project}
                featured
                tone="light"
              />
            ))}
          </div>
          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            {additionalWork.map((project) => (
              <WorkPreviewCard
                key={project.slug}
                project={project}
                tone="light"
              />
            ))}
          </div>
          <div className="mt-10">
            <Button href="/work" variant="light">
              View all work
            </Button>
          </div>
        </Container>
      </section>

      <section className="border-y border-line py-20 lg:py-28">
        <Container>
          <SectionHeading
            eyebrow="Practice areas"
            title="Four ways we work with a business."
            body="Each division is a way into the same problem-first engagement, not a catalog of products."
          />
          <div className="mt-14 grid gap-px bg-line md:grid-cols-2">
            {services.map((service) => (
              <Link
                key={service.slug}
                href={service.href}
                className="group bg-navy p-8 transition-colors hover:bg-slate sm:p-10"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-mono text-sm text-gold">{service.number}</span>
                  <ArrowRight className="h-4 w-4 text-mist transition-transform group-hover:translate-x-1 group-hover:text-gold" />
                </div>
                <h3 className="mt-8 font-serif text-3xl text-paper">{service.name}</h3>
                <p className="mt-4 max-w-md text-sm leading-7 text-mist">{service.summary}</p>
                <p className="mt-8 text-xs uppercase tracking-[0.16em] text-gold">
                  View {service.shortName}
                </p>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-slate py-20 lg:py-28">
        <Container>
          <SectionHeading
            eyebrow="Where work tends to stall"
            title="Practical challenges, not generic pain points."
          />
          <ol className="mt-14 divide-y divide-line">
            {businessProblems.map((problem, index) => (
              <li
                key={problem.title}
                className="grid gap-4 py-8 md:grid-cols-[5rem_minmax(0,18rem)_1fr] md:items-start"
              >
                <span className="font-mono text-sm text-gold">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="font-serif text-2xl text-paper">{problem.title}</h3>
                <p className="max-w-2xl text-sm leading-7 text-mist">{problem.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="py-20 lg:py-28">
        <Container>
          <SectionHeading
            eyebrow="Method"
            title="A four-stage way of working."
            body="Discover, assess, implement, and optimize. The sequence is consistent; the intervention is not assumed in advance."
          />
          <div className="mt-12">
            <ApproachVisualization />
          </div>
          <div className="mt-10">
            <Button href="/approach" variant="secondary">
              Read the full methodology
            </Button>
          </div>
        </Container>
      </section>

      <section className="border-t border-line bg-light py-20 text-navy lg:py-28">
        <Container className="grid gap-10 border border-navy/10 bg-white p-8 lg:grid-cols-[1fr_1.2fr] lg:p-14">
          <Eyebrow tone="navy">Founder</Eyebrow>
          <div>
            <h2 className="font-serif text-3xl sm:text-4xl">
              {site.founder.displayName}
            </h2>
            <p className="mt-2 text-sm uppercase tracking-[0.16em] text-navy/45">
              Founder, {site.name}
            </p>
            <p className="mt-6 max-w-2xl text-base leading-8 text-navy/70">
              Akshar founded JotPM Consulting to combine analytical
              problem-solving with practical technology development. The firm
              is independent and founder-led.
            </p>
            <div className="mt-8">
              <Button href="/about" variant="light">
                Meet the founder
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-t border-line bg-navy-2 py-20 lg:py-24">
        <Container className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h2 className="font-serif text-4xl text-paper">
              Start with the business problem.
            </h2>
            <p className="mt-4 text-lg leading-8 text-mist">
              Whether you are improving existing processes, modernizing your
              technology, or exploring a new opportunity, the first step is
              understanding what your business needs.
            </p>
          </div>
          <Button href="/discuss-your-business">Discuss Your Business</Button>
        </Container>
      </section>
    </>
  );
}
