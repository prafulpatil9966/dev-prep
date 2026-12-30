"use client";

import Link from "next/link";
import { CheckCircle2, RotateCcw } from "lucide-react";
import { PageContainer } from "@/components/layout/PageContainer";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { useBookmarks } from "@/hooks/useBookmarks";
import { useProgress } from "@/hooks/useProgress";
import { getCategoryById } from "@/data/categories";
import { mergeImportedQuestions } from "@/data/questions";
import { useImportedQuestionSets } from "@/hooks/useImportedQuestionSets";

export default function RevisionPage() {
  const { bookmarkedIds, isBookmarked, toggleBookmark, isLoaded: bookmarksLoaded } = useBookmarks();
  const { sets: importedSets } = useImportedQuestionSets();
  const {
    viewedIds,
    responseByQuestionId,
    dismissedRevisionIds,
    isLoaded: progressLoaded,
    clearResponse,
  } = useProgress();

  const allIds = new Set<string>([
    ...bookmarkedIds,
    ...viewedIds,
    ...responseByQuestionId.keys(),
  ]);

  const questions = Array.from(allIds)
    .filter((id) => !dismissedRevisionIds.has(id))
    .map((id) =>
      mergeImportedQuestions(importedSets).find((question) => question.id === id)
    )
    .filter((question) => question !== undefined);

  async function removeFromRevision(questionId: string) {
    if (isBookmarked(questionId)) await toggleBookmark(questionId);
    await clearResponse(questionId);
  }

  return (
    <PageContainer>
      <SectionHeading
        eyebrow="Review"
        title="Revision mode"
        description="A focused pass through bookmarks, weak answers, and previously viewed questions."
      />

      <div className="mt-8 space-y-3">
        {progressLoaded && bookmarksLoaded && questions.length === 0 && (
          <EmptyState
            icon={<RotateCcw size={28} strokeWidth={1.5} />}
            title="Nothing to revise"
            description="Bookmarks and practice responses will appear here for review."
          />
        )}

        {questions.map((item) => {
          const response = responseByQuestionId.get(item.id);
          const sources = [
            isBookmarked(item.id) ? "Bookmarked" : null,
            response === "revision" ? "Need revision" : null,
            response === "didnt-know" ? "Didn't know" : null,
            viewedIds.has(item.id) ? "Previously viewed" : null,
          ].filter((source): source is string => Boolean(source));

          return (
            <Card key={item.id}>
              <Link
                href={item.setId.startsWith("set-")
                  ? `/questions/${item.slug}`
                  : `/questions/imported?id=${encodeURIComponent(item.id)}`}
                className="block"
              >
                <h3 className="font-serif text-base text-[var(--color-ink)]">{item.question}</h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Badge tone="accent">{getCategoryById(item.categoryId)?.title}</Badge>
                  {sources.map((source) => <Badge key={source}>{source}</Badge>)}
                </div>
              </Link>
              <div className="mt-4 border-t border-[var(--color-border)] pt-4">
                <Button
                  size="md"
                  variant="ghost"
                  onClick={() => void removeFromRevision(item.id)}
                >
                  <CheckCircle2 size={18} />
                  I&apos;m confident
                </Button>
              </div>
            </Card>
          );
        })}
      </div>
    </PageContainer>
  );
}
