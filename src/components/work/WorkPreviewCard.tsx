import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/cn";
import type { WorkProject } from "@/types";

export function WorkPreviewCard({
  project,
  featured = false,
  priority,
  tone = "dark",
}: {
  project: WorkProject;
  featured?: boolean;
  priority?: boolean;
  tone?: "dark" | "light";
}) {
  const light = tone === "light";

  return (
    <article
      className={cn(
        "flex h-full flex-col overflow-hidden border",
        light ? "border-navy/10 bg-white" : "border-line bg-slate",
        featured && "lg:flex-row",
      )}
    >
      <Link
        href={project.href}
        className={cn(
          "relative block aspect-[16/10] overflow-hidden",
          light ? "bg-[#efeae3]" : "bg-navy-2",
          featured && "lg:w-[56%] lg:self-center",
        )}
      >
        <Image
          src={project.previewImage}
          alt={project.previewAlt}
          fill
          unoptimized
          priority={priority ?? featured}
          sizes={featured ? "(min-width: 1024px) 56vw, 100vw" : "(min-width: 1024px) 50vw, 100vw"}
          className="object-contain object-center"
        />
      </Link>
      <div className={cn("flex flex-1 flex-col p-7", featured && "lg:p-10")}>
        <p
          className={cn(
            "text-xs uppercase tracking-[0.16em]",
            light ? "text-navy/45" : "text-gold",
          )}
        >
          Interactive Demonstration · Concept Project · Synthetic Data
        </p>
        <h3
          className={cn(
            "mt-4 font-serif leading-snug",
            featured ? "text-3xl" : "text-2xl",
            light ? "text-navy" : "text-paper",
          )}
        >
          <Link href={project.href} className={light ? "hover:text-navy/70" : "hover:text-gold"}>
            {project.title}
          </Link>
        </h3>
        <p
          className={cn(
            "mt-4 text-sm leading-7",
            light ? "text-navy/70" : "text-mist",
          )}
        >
          {project.problem}
        </p>
        <ul
          className={cn(
            "mt-5 grid gap-2 text-sm",
            featured ? "sm:grid-cols-2" : "",
            light ? "text-navy/80" : "text-paper",
          )}
        >
          {project.capabilities.map((item) => (
            <li key={item} className="flex gap-2">
              <span className={light ? "text-navy/40" : "text-gold"} aria-hidden="true">
                ·
              </span>
              {item}
            </li>
          ))}
        </ul>
        <p
          className={cn(
            "mt-5 text-xs leading-6",
            light ? "text-navy/50" : "text-mist/80",
          )}
        >
          {project.syntheticDisclosure}
        </p>
        <Link
          href={project.href}
          className={cn(
            "mt-6 text-sm",
            light ? "text-navy" : "text-paper",
          )}
        >
          Open demonstration →
        </Link>
      </div>
    </article>
  );
}
