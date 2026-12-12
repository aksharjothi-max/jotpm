import { notFound } from "next/navigation";
import { ProjectFrame } from "@/components/work/ProjectFrame";
import { ClientPortalDemo } from "@/components/demos/ClientPortalDemo";
import { CrmWorkspace } from "@/components/demos/CrmWorkspace";
import { NorthlineSite } from "@/components/demos/NorthlineSite";
import { PerformanceDashboard } from "@/components/demos/PerformanceDashboard";
import { WorkflowSimulator } from "@/components/demos/WorkflowSimulator";
import { getWorkProject, workProjects } from "@/data/work";
import { createPageMetadata } from "@/lib/metadata";

export function generateStaticParams() {
  return workProjects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getWorkProject(slug);
  if (!project) return {};
  return createPageMetadata({
    title: project.title,
    description: project.summary,
    path: project.href,
  });
}

export default async function WorkProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getWorkProject(slug);
  if (!project) notFound();

  return (
    <ProjectFrame project={project}>
      {slug === "business-intelligence-dashboard" ? <PerformanceDashboard /> : null}
      {slug === "customer-management-system" ? <CrmWorkspace /> : null}
      {slug === "client-portal" ? <ClientPortalDemo /> : null}
      {slug === "workflow-automation" ? <WorkflowSimulator /> : null}
      {slug === "business-website" ? <NorthlineSite /> : null}
    </ProjectFrame>
  );
}
