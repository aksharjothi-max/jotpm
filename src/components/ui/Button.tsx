import Link from "next/link";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "ghost" | "light";

const variants: Record<Variant, string> = {
  primary:
    "bg-gold text-navy hover:bg-[#c9b48d] border border-gold",
  secondary:
    "border border-line text-paper hover:border-gold hover:text-gold bg-transparent",
  ghost:
    "text-paper hover:text-gold underline-offset-4 hover:underline bg-transparent",
  light:
    "bg-navy text-paper hover:bg-navy-2 border border-navy",
};

export function Button({
  href,
  children,
  variant = "primary",
  className,
  type = "button",
  disabled,
  onClick,
}: {
  href?: string;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
  onClick?: () => void;
}) {
  const classes = cn(
    "inline-flex min-h-11 items-center justify-center px-5 text-sm tracking-[0.04em] transition-colors duration-200",
    variants[variant],
    disabled && "pointer-events-none opacity-50",
    className,
  );

  if (href) {
    if (href.startsWith("mailto:") || href.startsWith("http")) {
      return (
        <a href={href} className={classes}>
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} disabled={disabled} onClick={onClick}>
      {children}
    </button>
  );
}
