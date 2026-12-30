interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
}

/** Editorial-style heading: small accent eyebrow label, serif title, and
 * an optional supporting line — reused across every page. */
export function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  return (
    <div>
      {eyebrow && (
        <p className="mb-2 text-xs font-semibold tracking-[0.18em] text-[var(--color-accent)] uppercase">
          {eyebrow}
        </p>
      )}
      <h1 className="font-serif text-2xl leading-tight text-[var(--color-ink)] sm:text-3xl">
        {title}
      </h1>
      {description && (
        <p className="mt-2 max-w-prose text-[var(--color-ink-muted)]">{description}</p>
      )}
    </div>
  );
}
