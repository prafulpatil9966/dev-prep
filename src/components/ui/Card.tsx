import type { ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import styles from "./Card.module.scss";

interface CardProps {
  children: ReactNode;
  className?: string;
  /** Renders as a link when given, otherwise a plain div. */
  href?: string;
}

/** Reusable editorial card shell. Renders as a link when `href` is given,
 * otherwise a plain div, so the same visual component works for both
 * static content blocks and tappable navigation targets. */
export function Card({ children, className, href }: CardProps) {
  const classes = cn(
    "rounded-2xl border border-[var(--color-border)] bg-[var(--color-paper-raised)] p-5",
    href && "block",
    styles.card,
    href && styles.interactive,
    className
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return <div className={classes}>{children}</div>;
}

