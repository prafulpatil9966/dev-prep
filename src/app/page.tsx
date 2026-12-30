"use client";

import { PageContainer } from "@/components/layout/PageContainer";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProgressOverview } from "@/components/dashboard/ProgressOverview";
import { QuestionSetCard } from "@/components/dashboard/QuestionSetCard";
import { QuickActions } from "@/components/dashboard/QuickActions";
import { RecentActivity } from "@/components/dashboard/RecentActivity";
import { useProgress } from "@/hooks/useProgress";
import { useBookmarks } from "@/hooks/useBookmarks";
import { QUESTIONS, getQuestionById } from "@/data/questions";
import { QUESTION_SETS, DIFFICULTY_COLLECTIONS, getSetQuestions, getCollectionQuestions } from "@/data/sets";

export default function Home() {
  const { completedIds, recentlyViewed, recentlyCompleted } = useProgress();
  const { bookmarkedIds } = useBookmarks();

  const nextQuestion = QUESTIONS.find((q) => !completedIds.has(q.id)) ?? QUESTIONS[QUESTIONS.length - 1];
  const continueHref = nextQuestion ? `/questions/${nextQuestion.slug}` : "/questions";

  const recentlyViewedQuestions = recentlyViewed
    .map((record) => getQuestionById(record.questionId))
    .filter((q) => q !== undefined);
  const recentlyCompletedQuestions = recentlyCompleted
    .map((record) => getQuestionById(record.questionId))
    .filter((q) => q !== undefined);

  return (
    <PageContainer>
      <SectionHeading
        eyebrow="Welcome"
        title="Become interview ready."
        description="Your personal React interview preparation space."
      />

      <section className="mt-6">
        <ProgressOverview
          total={QUESTIONS.length}
          completed={completedIds.size}
          bookmarked={bookmarkedIds.size}
        />
      </section>

      <section className="mt-10">
        <h2 className="mb-4 text-sm font-semibold tracking-wide text-[var(--color-ink-muted)] uppercase">
          Interview question sets
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {QUESTION_SETS.map((set) => {
            const questions = getSetQuestions(set);
            const completed = questions.filter((q) => completedIds.has(q.id)).length;
            return (
              <QuestionSetCard
                key={set.id}
                eyebrow={set.label}
                title={set.title}
                description={set.description}
                rangeLabel={set.rangeLabel}
                total={questions.length}
                completed={completed}
                href={`/questions?category=${set.categoryId}`}
              />
            );
          })}

          {DIFFICULTY_COLLECTIONS.map((collection) => {
            const questions = getCollectionQuestions(collection);
            if (questions.length === 0) return null;
            const completed = questions.filter((q) => completedIds.has(q.id)).length;
            return (
              <QuestionSetCard
                key={collection.id}
                eyebrow={collection.title}
                title={`${collection.title} questions`}
                description={collection.description}
                total={questions.length}
                completed={completed}
                href={`/questions?difficulty=${collection.id}`}
              />
            );
          })}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="mb-4 text-sm font-semibold tracking-wide text-[var(--color-ink-muted)] uppercase">
          Quick actions
        </h2>
        <QuickActions continueHref={continueHref} />
      </section>

      <section className="mt-10">
        <h2 className="mb-4 text-sm font-semibold tracking-wide text-[var(--color-ink-muted)] uppercase">
          Recent activity
        </h2>
        <RecentActivity
          recentlyViewed={recentlyViewedQuestions}
          recentlyCompleted={recentlyCompletedQuestions}
        />
      </section>
    </PageContainer>
  );
}


