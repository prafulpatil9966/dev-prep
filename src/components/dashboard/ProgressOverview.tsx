import { ProgressBar } from "@/components/ui/ProgressBar";
import { Card } from "@/components/ui/Card";

interface ProgressOverviewProps {
  total: number;
  completed: number;
  bookmarked: number;
}

/** The four headline stats at the top of the dashboard. */
export function ProgressOverview({ total, completed, bookmarked }: ProgressOverviewProps) {
  const percent = total > 0 ? Math.round((completed / total) * 100) : 0;

  const stats = [
    { label: "Total questions", value: total },
    { label: "Completed", value: completed },
    { label: "Bookmarked", value: bookmarked },
    { label: "Overall completion", value: `${percent}%` },
  ];

  return (
    <Card>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label}>
            <p className="font-serif text-2xl text-[var(--color-ink)]">{stat.value}</p>
            <p className="mt-0.5 text-xs text-[var(--color-ink-muted)]">{stat.label}</p>
          </div>
        ))}
      </div>
      <div className="mt-5">
        <ProgressBar value={completed} total={total} />
      </div>
    </Card>
  );
}
