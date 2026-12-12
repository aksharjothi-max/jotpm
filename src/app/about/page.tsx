import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { site } from "@/config/site";
import { services } from "@/data/services";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "About",
  description:
    "JotPM Consulting is an independent, founder-led business and technology consultancy focused on practical implementation.",
  path: "/about",
});

const principles = [
  {
    title: "Understand before implementing",
    body: "No tool is selected until the operating constraint is named.",
  },
  {
    title: "Prioritize practical business value",
    body: "The smallest change that improves the work is preferred to a larger, fashionable one.",
  },
  {
    title: "Maintain transparency",
    body: "Scope, assumptions, and limitations are stated plainly, including when work is a demonstration rather than a client result.",
  },
  {
    title: "Build maintainable solutions",
    body: "Handover, definitions, and ownership are part of the work, not an afterthought.",
  },
  {
    title: "Respect client confidentiality",
    body: "Private research, prospect information, and correspondence are not published on this site.",
  },
  {
    title: "Measure outcomes responsibly",
    body: "Metrics are defined before they are displayed. Unverified claims are not used in marketing.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-line py-20 lg:py-28">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1fr]">
          <div>
            <Eyebrow>About</Eyebrow>
            <h1 className="mt-5 font-serif text-4xl leading-tight text-paper sm:text-5xl">
              An independent, founder-led consultancy.
            </h1>
          </div>
          <p className="self-end text-lg leading-8 text-mist">
            {site.name} helps organizations improve operational efficiency,
            strengthen decision-making, and build practical digital solutions.
            The firm is industry-agnostic, nationwide in its service
            orientation, and deliberately small.
          </p>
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

      <section className="py-20">
        <Container>
          <Eyebrow>Founder</Eyebrow>
          <h2 className="mt-4 font-serif text-4xl text-paper">
            {site.founder.displayName}
          </h2>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-mist">
            Akshar founded JotPM Consulting. His background combines business
            analytics, artificial intelligence, finance, operations, and
            business process improvement. The firm’s method reflects that mix:
            diagnose the operation, then apply only the technology the
            operation can absorb.
          </p>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-mist">
            This page does not list employers, certifications, client names, or
            awards. Those claims are omitted unless they can be stated as
            verified facts.
          </p>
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
        <Container>
          <h2 className="font-serif text-3xl text-paper">
            Business and technology capabilities
          </h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {services.map((service) => (
              <li key={service.slug} className="border border-line p-5">
                <p className="text-xs text-gold">{service.number}</p>
                <p className="mt-2 text-lg text-paper">{service.name}</p>
                <p className="mt-2 text-sm text-mist">{service.summary}</p>
              </li>
            ))}
          </ul>
          <div className="mt-10">
            <Button href="/contact">Discuss Your Business</Button>
          </div>
        </Container>
      </section>
    </>
  );
}
