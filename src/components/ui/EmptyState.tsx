import type { ReactNode } from "react";

interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
}

export function EmptyState({ icon, title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-[var(--color-border)] px-6 py-14 text-center">
      {icon && <div className="text-[var(--color-ink-muted)]">{icon}</div>}
      <p className="font-serif text-lg text-[var(--color-ink)]">{title}</p>
      {description && (
        <p className="max-w-xs text-sm text-[var(--color-ink-muted)]">{description}</p>
      )}
      {action}
    </div>
  );
}
