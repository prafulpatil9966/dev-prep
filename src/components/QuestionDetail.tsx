"use client";

import { useEffect } from "react";
import { Bookmark, BookmarkCheck, CheckCircle2, Circle } from "lucide-react";
import { IconButton } from "@/components/ui/IconButton";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { useBookmarks } from "@/hooks/useBookmarks";
import { useProgress } from "@/hooks/useProgress";
import { cn } from "@/lib/utils";
import type { Question } from "@/types/question";

interface QuestionDetailProps {
  question: Question;
  categoryTitle: string;
}

/** Client-side interactive shell for a single question: bookmarking and
 * read-progress both live in IndexedDB, so this piece needs the browser. */
export function QuestionDetail({ question, categoryTitle }: QuestionDetailProps) {
  const { isBookmarked, toggleBookmark } = useBookmarks();
  const { isCompleted, toggleCompleted, recordView } = useProgress();
  const bookmarked = isBookmarked(question.id);
  const completed = isCompleted(question.id);

  // Opening a question always counts as "viewed"; completion is a
  // separate, explicit action below.
  useEffect(() => {
    recordView(question.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [question.id]);

  return (
    <article>
      <div className="flex flex-wrap items-center gap-2">
        <Badge tone="accent">{categoryTitle}</Badge>
        <Badge>{question.difficulty}</Badge>
      </div>

      <div className="mt-4 flex items-start justify-between gap-4">
        <h1 className="font-serif text-2xl leading-snug text-[var(--color-ink)] sm:text-3xl">
          {question.question}
        </h1>
        <IconButton
          aria-label={bookmarked ? "Remove bookmark" : "Add bookmark"}
          active={bookmarked}
          onClick={() => toggleBookmark(question.id)}
          className="shrink-0"
        >
          {bookmarked ? <BookmarkCheck size={20} /> : <Bookmark size={20} />}
        </IconButton>
      </div>

      {question.topic && (
        <p className="mt-4 text-sm font-medium text-[var(--color-ink-muted)]">Topic: {question.topic}</p>
      )}

      {question.contentStatus === "placeholder" && (
        <div className="mt-6 rounded-lg border border-[var(--color-border)] bg-[var(--color-accent-soft)] p-4 text-sm text-[var(--color-ink)]">
          Original content not available. This is a clearly marked placeholder for the missing question and answer.
        </div>
      )}

      <div className={cn("prose mt-8")}>
        <p>{question.answer}</p>
      </div>

      {question.explanation && (
        <section className="mt-6">
          <h2 className="font-serif text-lg text-[var(--color-ink)]">Explanation</h2>
          <p className="mt-2 text-sm leading-7 text-[var(--color-ink-muted)]">{question.explanation}</p>
        </section>
      )}

      {question.codeExample && (
        <section className="mt-6">
          <h2 className="font-serif text-lg text-[var(--color-ink)]">Code example</h2>
          <pre className="mt-3 overflow-x-auto rounded-lg border border-[var(--color-border)] bg-[var(--color-paper-raised)] p-4 text-sm"><code>{question.codeExample}</code></pre>
        </section>
      )}

      {question.revisionNotes && (
        <section className="mt-6">
          <h2 className="font-serif text-lg text-[var(--color-ink)]">Revision notes</h2>
          <p className="mt-2 text-sm leading-7 text-[var(--color-ink-muted)]">{question.revisionNotes}</p>
        </section>
      )}

      <div className="mt-8 border-t border-[var(--color-border)] pt-6">
        <Button
          variant={completed ? "secondary" : "primary"}
          onClick={() => toggleCompleted(question.id)}
        >
          {completed ? <CheckCircle2 size={18} /> : <Circle size={18} />}
          {completed ? "Marked as complete" : "Mark as complete"}
        </Button>
      </div>
    </article>
  );
}

