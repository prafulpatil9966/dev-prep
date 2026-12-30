"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { PageContainer } from "@/components/layout/PageContainer";
import { QuestionDetail } from "@/components/QuestionDetail";
import { EmptyState } from "@/components/ui/EmptyState";
import { useImportedQuestionSets } from "@/hooks/useImportedQuestionSets";

function ImportedQuestionContent() {
  const searchParams = useSearchParams();
  const id = searchParams.get("id") ?? "";
  const { sets, isLoaded } = useImportedQuestionSets();
  const question = sets
    .flatMap((set) => set.questions)
    .find((item) => item.id === id);

  if (!isLoaded) return null;
  if (!question) {
    return (
      <EmptyState
        title="Imported question unavailable"
        description="This question is not available in the local question sets."
      />
    );
  }

  return <QuestionDetail question={question} categoryTitle="Imported set" />;
}

export default function ImportedQuestionPage() {
  return (
    <PageContainer>
      <Suspense fallback={null}>
        <ImportedQuestionContent />
      </Suspense>
    </PageContainer>
  );
}
