import { ApproachVisualization } from "@/components/home/ApproachVisualization";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { detailedRoadmap } from "@/data/approach";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Our Approach",
  description:
    "JotPM’s methodology from discovery through handover, with a preference for improving existing systems when they are fit for purpose.",
  path: "/approach",
});

export default function ApproachPage() {
  return (
    <>
      <section className="border-b border-line py-20 lg:py-28">
        <Container className="max-w-3xl">
          <Eyebrow>Our approach</Eyebrow>
          <h1 className="mt-5 font-serif text-4xl leading-tight text-paper sm:text-5xl">
            Understand the system. Change only what it needs.
          </h1>
          <p className="mt-6 text-lg leading-8 text-mist">
            JotPM prefers improving or integrating existing technology when it
            is appropriate, rather than replacing systems as a default. New
            software is a last resort when process, data, and current tools
            cannot support the work.
          </p>
        </Container>
      </section>

      <section className="bg-slate py-20">
        <Container>
          <h2 className="font-serif text-3xl text-paper">Four stages</h2>
          <div className="mt-10">
            <ApproachVisualization />
          </div>
        </Container>
      </section>

      <section className="bg-light py-20 text-navy">
        <Container>
          <Eyebrow tone="navy">Roadmap</Eyebrow>
          <h2 className="mt-4 font-serif text-4xl">Ten connected stages</h2>
          <ol className="relative mt-14 space-y-0 before:absolute before:left-[1.15rem] before:top-3 before:h-[calc(100%-1.5rem)] before:w-px before:bg-navy/15">
            {detailedRoadmap.map((item) => (
              <li key={item.step} className="relative grid gap-4 py-6 sm:grid-cols-[6rem_1fr] sm:gap-10">
                <div className="flex items-center gap-3 sm:block">
                  <span className="relative z-10 inline-flex h-10 w-10 items-center justify-center border border-navy bg-light font-mono text-xs">
                    {item.step}
                  </span>
                </div>
                <div>
                  <h3 className="font-serif text-2xl">{item.title}</h3>
                  <p className="mt-2 max-w-2xl text-sm leading-7 text-navy/70">{item.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="py-16">
        <Container className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <p className="max-w-xl text-mist">
            If a current system already holds the truth, the work is to make
            that truth usable—not to start over.
          </p>
          <Button href="/discuss-your-business">Discuss Your Business</Button>
        </Container>
      </section>
    </>
  );
}
