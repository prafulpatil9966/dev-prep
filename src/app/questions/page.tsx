import { Suspense } from "react";
import { PageContainer } from "@/components/layout/PageContainer";
import { QuestionsList } from "@/components/QuestionsList";

export const metadata = { title: "Questions" };

export default function QuestionsPage() {
  return (
    <PageContainer>
      <Suspense fallback={null}>
        <QuestionsList />
      </Suspense>
    </PageContainer>
  );
}

