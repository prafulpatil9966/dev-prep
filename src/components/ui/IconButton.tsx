import type { ButtonHTMLAttributes, ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  "aria-label": string;
  active?: boolean;
  /** Renders as a link when given, otherwise a plain button. */
  href?: string;
  children: ReactNode;
}

/** Icon-only control sized to a comfortable 44x44pt touch target. */
export function IconButton({
  active = false,
  href,
  className,
  children,
  ...props
}: IconButtonProps) {
  const classes = cn(
    "flex h-11 w-11 items-center justify-center rounded-full transition-colors duration-150",
    active
      ? "bg-[var(--color-accent-soft)] text-[var(--color-accent)]"
      : "text-[var(--color-ink-muted)] hover:bg-[var(--color-accent-soft)] hover:text-[var(--color-ink)]",
    className
  );

  if (href) {
    return (
      <Link href={href} aria-label={props["aria-label"]} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}

