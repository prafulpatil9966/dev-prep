import { Eye, CheckCircle2 } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import type { Question } from "@/types/question";

interface RecentActivityProps {
  recentlyViewed: Question[];
  recentlyCompleted: Question[];
}

function ActivityList({ questions, emptyLabel }: { questions: Question[]; emptyLabel: string }) {
  if (questions.length === 0) {
    return <EmptyState title={emptyLabel} />;
  }

  return (
    <div className="space-y-2">
      {questions.map((question) => (
        <Card key={question.id} href={`/questions/${question.slug}`} className="p-4">
          <p className="truncate text-sm font-medium text-[var(--color-ink)]">
            {question.question}
          </p>
        </Card>
      ))}
    </div>
  );
}

export function RecentActivity({ recentlyViewed, recentlyCompleted }: RecentActivityProps) {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
      <div>
        <h3 className="mb-3 flex items-center gap-1.5 text-sm font-semibold text-[var(--color-ink-muted)]">
          <Eye size={15} /> Recently viewed
        </h3>
        <ActivityList questions={recentlyViewed} emptyLabel="Nothing viewed yet" />
      </div>
      <div>
        <h3 className="mb-3 flex items-center gap-1.5 text-sm font-semibold text-[var(--color-ink-muted)]">
          <CheckCircle2 size={15} /> Recently completed
        </h3>
        <ActivityList questions={recentlyCompleted} emptyLabel="Nothing completed yet" />
      </div>
    </div>
  );
}
