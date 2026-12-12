import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { workProjects } from "@/data/work";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Our Work",
  description:
    "Demonstration projects for analytics, CRM, client portals, workflow, and small-business websites. Concept work using synthetic data.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <section className="py-20">
      <Container>
        <Eyebrow>Our work</Eyebrow>
        <h1 className="mt-4 max-w-3xl font-serif text-4xl text-paper sm:text-5xl">
          A portfolio built to hold real work later.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-mist">
          This showcase can accommodate completed client projects, internal
          builds, case studies, interactive demonstrations, and research-backed
          concepts. It currently contains only labeled demonstrations. No
          commercial results, testimonials, or customer names are invented.
        </p>
        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {workProjects.map((project) => (
            <Link
              key={project.slug}
              href={project.href}
              className="flex flex-col border border-line bg-slate p-7 hover:border-gold"
            >
              <span className="text-xs uppercase tracking-[0.16em] text-gold">
                {project.kind} · synthetic data
              </span>
              <h2 className="mt-4 font-serif text-2xl text-paper">{project.title}</h2>
              <p className="mt-3 flex-1 text-sm leading-7 text-mist">{project.summary}</p>
              <span className="mt-6 text-sm text-paper">Open project →</span>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
