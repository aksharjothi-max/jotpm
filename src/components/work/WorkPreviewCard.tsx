import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/cn";
import type { WorkProject } from "@/types";

export function WorkPreviewCard({
  project,
  featured = false,
  priority,
  tone = "dark",
  showKindBadge = true,
}: {
  project: WorkProject;
  featured?: boolean;
  priority?: boolean;
  tone?: "dark" | "light";
  showKindBadge?: boolean;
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
          "relative block overflow-hidden bg-transparent",
          featured && "lg:w-[56%] lg:shrink-0",
        )}
      >
        <Image
          src={project.previewImage}
          alt={project.previewAlt}
          width={1440}
          height={900}
          unoptimized
          priority={priority ?? featured}
          sizes={featured ? "(min-width: 1024px) 56vw, 100vw" : "(min-width: 1024px) 50vw, 100vw"}
          className="h-auto w-full"
        />
      </Link>
      <div className={cn("flex flex-1 flex-col p-7", featured && "lg:p-10")}>
        {showKindBadge ? (
          <p
            className={cn(
              "text-xs uppercase tracking-[0.16em]",
              light ? "text-navy/45" : "text-gold",
            )}
          >
            Interactive Demonstration · Concept Project · Synthetic Data
          </p>
        ) : null}
        <h3
          className={cn(
            "font-serif leading-snug",
            showKindBadge ? "mt-4" : "mt-0",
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
          {project.ctaLabel} →
        </Link>
      </div>
    </article>
  );
}
