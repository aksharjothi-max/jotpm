import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { site } from "@/config/site";
import {
  analysisToAction,
  founderBiography,
  industryExperience,
  principles,
} from "@/data/about";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "About",
  description:
    "Meet Akshar Jothi, founder of JotPM Consulting—an independent business and technology consultancy focused on practical implementation.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-line py-20 lg:py-28">
        <Container className="max-w-3xl">
          <Eyebrow>About</Eyebrow>
          <h1 className="mt-5 font-serif text-4xl leading-tight text-paper sm:text-5xl">
            Meet the founder
          </h1>
          <p className="mt-4 text-sm uppercase tracking-[0.16em] text-gold">
            {site.founder.displayName} · {site.founder.role}, {site.name}
          </p>
          {founderBiography.map((paragraph) => (
            <p key={paragraph} className="mt-6 text-lg leading-8 text-mist">
              {paragraph}
            </p>
          ))}
          <p className="mt-6 text-sm text-mist">
            <a
              href={site.social.linkedin}
              className="text-paper underline-offset-4 hover:text-gold hover:underline"
            >
              LinkedIn
            </a>
          </p>
        </Container>
      </section>

      <section className="bg-light py-20 text-navy">
        <Container>
          <h2 className="font-serif text-3xl">Experience across industries</h2>
          <p className="mt-4 max-w-2xl text-base leading-8 text-navy/70">
            The practice draws on work that has sat at the intersection of
            analysis, operations, and technology.
          </p>
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {industryExperience.map((item) => (
              <article key={item.title} className="border-t border-navy/15 pt-5">
                <h3 className="font-serif text-2xl">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-navy/70">{item.body}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <h2 className="font-serif text-3xl text-paper">From analysis to action</h2>
          <p className="mt-4 max-w-2xl text-base leading-8 text-mist">
            Examples of how research and analysis have turned into practical
            work. These are anonymized summaries, not named client case studies.
          </p>
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {analysisToAction.map((item) => (
              <article key={item.title} className="border border-line p-6">
                <h3 className="font-serif text-2xl text-paper">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-mist">{item.body}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-light py-20 text-navy">
        <Container className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="font-serif text-3xl">Mission</h2>
            <p className="mt-5 text-xl leading-9">
              To help businesses make better decisions, operate more
              efficiently, and adopt technology that creates meaningful value.
            </p>
          </div>
          <div>
            <h2 className="font-serif text-3xl">Philosophy</h2>
            <p className="mt-5 text-base leading-8 text-navy/70">
              Business-first, technology-enabled. Implementation over theory.
              Long-term maintainability over short-term spectacle. JotPM does
              not exist to sell a stack; it exists to improve how a business
              runs.
            </p>
          </div>
        </Container>
      </section>

      <section className="border-y border-line bg-slate py-20">
        <Container>
          <h2 className="font-serif text-3xl text-paper">Core principles</h2>
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {principles.map((item) => (
              <article key={item.title} className="border-t border-gold/40 pt-5">
                <h3 className="font-serif text-2xl text-paper">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-mist">{item.body}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20">
        <Container className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <p className="max-w-xl text-lg leading-8 text-mist">
            If this way of working fits the problem in front of you, start a
            conversation.
          </p>
          <Button href="/discuss-your-business">Discuss Your Business</Button>
        </Container>
      </section>
    </>
  );
}
