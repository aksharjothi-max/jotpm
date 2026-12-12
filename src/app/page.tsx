import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ApproachVisualization } from "@/components/home/ApproachVisualization";
import { HeroVisualization } from "@/components/home/HeroVisualization";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/config/site";
import { businessProblems } from "@/data/problems";
import { services } from "@/data/services";
import { workProjects } from "@/data/work";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: site.name,
  description: `${site.tagline} ${site.description}`,
  path: "/",
});

export default function HomePage() {
  const featured = workProjects.filter((project) => project.featured);

  return (
    <>
      <section className="relative overflow-hidden border-b border-line">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(185,164,126,0.08),transparent_36%)]" />
        <Container width="wide" className="grid items-center gap-12 py-20 lg:grid-cols-[1.15fr_0.85fr] lg:py-28">
          <div>
            <Eyebrow>Independent business & technology consulting</Eyebrow>
            <h1 className="mt-6 max-w-xl font-serif text-4xl leading-[1.05] tracking-tight text-paper sm:text-6xl">
              {site.tagline}
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-8 text-mist">
              Helping businesses solve operational challenges, make better
              decisions, and build technology that works.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button href="/services">Explore Our Services</Button>
              <Button href="/approach" variant="secondary">
                Our Approach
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
        <Container>
          <SectionHeading
            tone="light"
            eyebrow="Featured work"
            title="Demonstrations, not invented case studies."
            body="These projects show how an operating view, a CRM workspace, and a client portal can work. They use synthetic data and are labeled as concept work."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {featured.map((project, index) => (
              <Link
                key={project.slug}
                href={project.href}
                className="flex flex-col border border-navy/10 bg-white p-7 transition-colors hover:border-gold"
              >
                <span className="text-xs uppercase tracking-[0.16em] text-navy/45">
                  0{index + 1} · Concept project
                </span>
                <h3 className="mt-5 font-serif text-2xl leading-snug">{project.title}</h3>
                <p className="mt-4 flex-1 text-sm leading-7 text-navy/70">{project.summary}</p>
                <span className="mt-6 text-sm text-navy">Open demonstration →</span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20 lg:py-28">
        <Container className="grid gap-10 border border-line bg-slate p-8 lg:grid-cols-[1fr_1.2fr] lg:p-14">
          <Eyebrow>Founder</Eyebrow>
          <div>
            <h2 className="font-serif text-3xl text-paper sm:text-4xl">
              {site.founder.displayName}
            </h2>
            <p className="mt-2 text-sm uppercase tracking-[0.16em] text-gold">
              Founder, {site.name}
            </p>
            <p className="mt-6 max-w-2xl text-base leading-8 text-mist">
              Akshar founded JotPM Consulting to combine analytical
              problem-solving with practical technology development. His work
              sits at the intersection of business analytics, artificial
              intelligence, finance, operations, and business process
              improvement. The firm is independent and founder-led.
            </p>
            <div className="mt-8">
              <Button href="/about" variant="secondary">
                About the firm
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
          <Button href="/contact">Discuss Your Business</Button>
        </Container>
      </section>
    </>
  );
}
