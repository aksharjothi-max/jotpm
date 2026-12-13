import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { DemoBanner } from "@/components/ui/DemoBanner";
import { Eyebrow } from "@/components/ui/Eyebrow";
import type { WorkProject } from "@/types";

export function ProjectFrame({
  project,
  children,
}: {
  project: WorkProject;
  children: React.ReactNode;
}) {
  return (
    <>
      <DemoBanner>{project.syntheticDisclosure}</DemoBanner>
      <section className="border-b border-line py-16">
        <Container className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <Eyebrow>Interactive demonstration</Eyebrow>
            <h1 className="mt-4 font-serif text-4xl text-paper">{project.title}</h1>
            <p className="mt-4 text-lg leading-8 text-mist">{project.summary}</p>
          </div>
          <dl className="space-y-5 text-sm leading-7">
            <div>
              <dt className="uppercase tracking-[0.16em] text-gold">Business problem</dt>
              <dd className="mt-1 text-mist">{project.problem}</dd>
            </div>
            <div>
              <dt className="uppercase tracking-[0.16em] text-gold">Proposed solution</dt>
              <dd className="mt-1 text-mist">{project.solution}</dd>
            </div>
            <div>
              <dt className="uppercase tracking-[0.16em] text-gold">Technical approach</dt>
              <dd className="mt-1 text-mist">{project.technicalApproach}</dd>
            </div>
            <div>
              <dt className="uppercase tracking-[0.16em] text-gold">Business value</dt>
              <dd className="mt-1 text-mist">{project.businessValue}</dd>
            </div>
          </dl>
        </Container>
      </section>
      <section className="bg-light py-12 text-navy">{children}</section>
      <section className="py-12">
        <Container className="flex flex-wrap gap-4">
          <Button href="/work" variant="secondary">
            All demonstrations
          </Button>
          <Button href="/discuss-your-business">Discuss Your Business</Button>
        </Container>
      </section>
    </>
  );
}
