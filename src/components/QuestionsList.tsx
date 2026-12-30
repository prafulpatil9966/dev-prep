"use client";

import { useSearchParams } from "next/navigation";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { EmptyState } from "@/components/ui/EmptyState";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getCategoryById } from "@/data/categories";
import type { QuestionDifficulty } from "@/types/question";
import { useImportedQuestionSets } from "@/hooks/useImportedQuestionSets";
import { mergeImportedQuestions } from "@/data/questions";

const DIFFICULTY_TITLES: Record<QuestionDifficulty, string> = {
  easy: "Easy questions",
  medium: "Medium questions",
  hard: "Hard questions",
};

/** Reads the optional `?category=`/`?difficulty=` query params on the
 * client — required for a static export, where there is no server to
 * resolve search params per request. */
export function QuestionsList() {
  const searchParams = useSearchParams();
  const categoryId = searchParams.get("category") ?? undefined;
  const difficulty = (searchParams.get("difficulty") as QuestionDifficulty | null) ?? undefined;
  const category = categoryId ? getCategoryById(categoryId) : undefined;
  const { sets } = useImportedQuestionSets();

  const questions = mergeImportedQuestions(sets).filter((q) => {
    if (categoryId && q.categoryId !== categoryId) return false;
    if (difficulty && q.difficulty !== difficulty) return false;
    return true;
  });

  const title = category?.title ?? (difficulty ? DIFFICULTY_TITLES[difficulty] : "All questions");

  return (
    <>
      <SectionHeading
        eyebrow="Question bank"
        title={title}
        description="Tap a question to read the full answer."
      />

      <div className="mt-8 space-y-3">
        {questions.length === 0 && (
          <EmptyState
            title="No questions yet"
            description="This set is still being written. Check back soon."
          />
        )}

        {questions.map((item) => (
          <Card
            key={item.id}
            href={item.setId.startsWith("set-")
              ? `/questions/${item.slug}`
              : `/questions/imported?id=${encodeURIComponent(item.id)}`}
          >
            <h3 className="font-serif text-base text-[var(--color-ink)]">{item.question}</h3>
            <div className="mt-3 flex gap-2">
              <Badge>{getCategoryById(item.categoryId)?.title}</Badge>
              <Badge>{item.difficulty}</Badge>
            </div>
          </Card>
        ))}
      </div>
    </>
  );
}

