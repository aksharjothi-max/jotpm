import { Eyebrow } from "@/components/ui/Eyebrow";
import { cn } from "@/lib/cn";

export function SectionHeading({
  eyebrow,
  title,
  body,
  tone = "dark",
  className,
}: {
  eyebrow?: string;
  title: string;
  body?: string;
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <div className={cn("max-w-2xl", className)}>
      {eyebrow ? (
        <Eyebrow tone={tone === "dark" ? "gold" : "navy"} className="mb-4">
          {eyebrow}
        </Eyebrow>
      ) : null}
      <h2
        className={cn(
          "font-serif text-3xl leading-tight tracking-tight sm:text-4xl",
          tone === "dark" ? "text-paper" : "text-navy",
        )}
      >
        {title}
      </h2>
      {body ? (
        <p
          className={cn(
            "mt-4 text-base leading-7 sm:text-lg",
            tone === "dark" ? "text-mist" : "text-navy/70",
          )}
        >
          {body}
        </p>
      ) : null}
    </div>
  );
}
