import { cn } from "@/lib/cn";

export function Eyebrow({
  children,
  className,
  tone = "gold",
}: {
  children: React.ReactNode;
  className?: string;
  tone?: "gold" | "mist" | "navy";
}) {
  return (
    <p
      className={cn(
        "text-[0.72rem] font-medium uppercase tracking-[0.22em]",
        tone === "gold" && "text-gold",
        tone === "mist" && "text-mist",
        tone === "navy" && "text-navy/55",
        className,
      )}
    >
      {children}
    </p>
  );
}
