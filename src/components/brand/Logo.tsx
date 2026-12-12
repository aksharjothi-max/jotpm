import Link from "next/link";
import { cn } from "@/lib/cn";

type LogoProps = {
  href?: string;
  variant?: "dark" | "light";
  withWordmark?: boolean;
  className?: string;
};

export function Monogram({
  variant = "dark",
  className,
}: {
  variant?: "dark" | "light";
  className?: string;
}) {
  const inverted = variant === "light";
  return (
    <svg
      viewBox="0 0 40 40"
      className={cn("h-9 w-9 shrink-0", className)}
      aria-hidden="true"
    >
      <rect
        width="40"
        height="40"
        fill={inverted ? "#F5F7FA" : "#101C2C"}
      />
      <rect
        x="20"
        y="8"
        width="5"
        height="20"
        fill={inverted ? "#101C2C" : "#F5F7FA"}
      />
      <rect
        x="12"
        y="25"
        width="13"
        height="5"
        fill={inverted ? "#101C2C" : "#F5F7FA"}
      />
      <rect x="27" y="8" width="5" height="5" fill="#B9A47E" />
    </svg>
  );
}

export function Logo({
  href = "/",
  variant = "dark",
  withWordmark = true,
  className,
}: LogoProps) {
  const inverted = variant === "light";
  const content = (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <Monogram variant={variant} />
      {withWordmark ? (
        <span className="flex flex-col leading-none">
          <span
            className={cn(
              "font-serif text-[1.15rem] tracking-[0.04em]",
              inverted ? "text-paper" : "text-navy",
            )}
          >
            JotPM
          </span>
          <span
            className={cn(
              "mt-1 text-[0.62rem] uppercase tracking-[0.22em]",
              inverted ? "text-mist" : "text-navy/60",
            )}
          >
            Consulting
          </span>
        </span>
      ) : null}
    </span>
  );

  if (!href) return content;

  return (
    <Link href={href} className="focus-ring rounded-sm">
      <span className="sr-only">JotPM Consulting home</span>
      {content}
    </Link>
  );
}
