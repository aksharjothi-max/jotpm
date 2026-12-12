import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { WorkPreviewCard } from "@/components/work/WorkPreviewCard";
import { workProjects } from "@/data/work";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Work",
  description:
    "Interactive demonstrations of websites, dashboards, CRM, workflow, and client portals. Concept projects using synthetic data.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <section className="py-20">
      <Container>
        <Eyebrow>Work</Eyebrow>
        <h1 className="mt-4 max-w-3xl font-serif text-4xl text-paper sm:text-5xl">
          Interactive demonstrations of practical systems.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-mist">
          Each project below is a working demonstration: a concept project
          built with synthetic data. Open one to use it.
        </p>
        <div className="mt-14 space-y-8">
          {workProjects.map((project, index) => (
            <WorkPreviewCard
              key={project.slug}
              project={project}
              featured
              priority={index < 2}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
