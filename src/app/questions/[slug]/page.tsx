import { notFound } from "next/navigation";
import { PageContainer } from "@/components/layout/PageContainer";
import { QuestionDetail } from "@/components/QuestionDetail";
import { QUESTIONS, getQuestionBySlug } from "@/data/questions";
import { getCategoryById } from "@/data/categories";

export function generateStaticParams() {
  return QUESTIONS.map((question) => ({ slug: question.slug }));
}

export async function generateMetadata({ params }: PageProps<"/questions/[slug]">) {
  const { slug } = await params;
  const question = getQuestionBySlug(slug);
  return { title: question?.question ?? "Question" };
}

export default async function QuestionPage({ params }: PageProps<"/questions/[slug]">) {
  const { slug } = await params;
  const question = getQuestionBySlug(slug);
  if (!question) notFound();

  const category = getCategoryById(question.categoryId);

  return (
    <PageContainer>
      <QuestionDetail question={question} categoryTitle={category?.title ?? "General"} />
    </PageContainer>
  );
}
