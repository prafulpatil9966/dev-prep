import { ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { ProgressBar } from "@/components/ui/ProgressBar";

interface QuestionSetCardProps {
  eyebrow?: string;
  title: string;
  description: string;
  rangeLabel?: string;
  total: number;
  completed: number;
  href: string;
}

/** Reused for both the numbered curriculum sets and the Easy/Medium/Hard
 * collections — same shape, different data source. */
export function QuestionSetCard({
  eyebrow,
  title,
  description,
  rangeLabel,
  total,
  completed,
  href,
}: QuestionSetCardProps) {
  const percent = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <Card href={href}>
      <div className="flex items-start justify-between gap-3">
        <div>
          {eyebrow && <Badge tone="accent">{eyebrow}</Badge>}
          <h3 className="mt-2 font-serif text-lg text-[var(--color-ink)]">{title}</h3>
          <p className="mt-1 text-sm text-[var(--color-ink-muted)]">{description}</p>
        </div>
        <ArrowRight size={18} className="mt-1 shrink-0 text-[var(--color-ink-muted)]" />
      </div>

      <div className="mt-4 flex items-center justify-between text-xs text-[var(--color-ink-muted)]">
        <span>{rangeLabel ?? `${total} ${total === 1 ? "question" : "questions"}`}</span>
        <span className="font-medium text-[var(--color-ink)]">{percent}%</span>
      </div>
      <div className="mt-2">
        <ProgressBar value={completed} total={total} />
      </div>

      <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-accent)]">
        Continue learning
        <ArrowRight size={14} />
      </span>
    </Card>
  );
}
