interface ProgressBarProps {
  value: number;
  total: number;
  label?: string;
}

export function ProgressBar({ value, total, label }: ProgressBarProps) {
  const percent = total > 0 ? Math.min(100, Math.round((value / total) * 100)) : 0;

  return (
    <div>
      {label && (
        <div className="mb-2 flex items-baseline justify-between text-sm">
          <span className="text-[var(--color-ink-muted)]">{label}</span>
          <span className="font-medium text-[var(--color-ink)]">
            {value}/{total}
          </span>
        </div>
      )}
      <div
        role="progressbar"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        className="h-2 w-full overflow-hidden rounded-full bg-[var(--color-border)]/60"
      >
        <div
          className="h-full rounded-full bg-[var(--color-accent)] transition-all duration-300"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
