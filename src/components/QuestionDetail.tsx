"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Bookmark, BookmarkCheck, ChevronLeft, ChevronRight, CheckCircle2, Circle } from "lucide-react";
import { IconButton } from "@/components/ui/IconButton";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { useBookmarks } from "@/hooks/useBookmarks";
import { useProgress } from "@/hooks/useProgress";
import { cn } from "@/lib/utils";
import type { Question } from "@/types/question";
import { QUESTIONS } from "@/data/questions";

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
  const sameSet = QUESTIONS.filter((item) => item.setId === question.setId);
  const position = sameSet.findIndex((item) => item.id === question.id);
  const previous = position > 0 ? sameSet[position - 1] : undefined;
  const next = position >= 0 && position < sameSet.length - 1 ? sameSet[position + 1] : undefined;

  // Opening a question always counts as "viewed"; completion is a
  // separate, explicit action below.
  useEffect(() => {
    recordView(question.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [question.id]);

  return (
    <article>
      {position >= 0 && (previous || next) && (
        <nav
          aria-label="Question navigation"
          className="sticky top-14 z-10 mb-5 -mx-5 flex items-center justify-between border-b border-[var(--color-border)] bg-[var(--color-paper)]/95 px-5 py-2 backdrop-blur-sm md:top-0 md:-mx-8 md:px-8"
        >
          {previous ? (
            <Link
              href={`/questions/${previous.slug}`}
              className="inline-flex min-h-11 items-center gap-1 text-sm font-medium text-[var(--color-ink-muted)] transition-colors hover:text-[var(--color-accent)]"
            >
              <ChevronLeft size={18} /> Previous
            </Link>
          ) : <span />}
          {next ? (
            <Link
              href={`/questions/${next.slug}`}
              className="inline-flex min-h-11 items-center gap-1 text-sm font-medium text-[var(--color-ink-muted)] transition-colors hover:text-[var(--color-accent)]"
            >
              Next <ChevronRight size={18} />
            </Link>
          ) : <span />}
        </nav>
      )}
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

