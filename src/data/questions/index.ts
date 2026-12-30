import type { Question } from "@/types/question";
import { SAMPLE_QUESTIONS } from "@/data/questions/sample";
import { SET_A_QUESTIONS } from "@/data/questions/set-a";
import { SET_B_QUESTIONS } from "@/data/questions/set-b";
import { SET_C_QUESTIONS } from "@/data/questions/set-c";

/** Aggregated built-in question bank. Imported sets are merged at runtime
 * through QuestionSetDocument questions and must use the same data shape. */
export const QUESTIONS: Question[] = [
  ...SAMPLE_QUESTIONS,
  ...SET_A_QUESTIONS,
  ...SET_B_QUESTIONS,
  ...SET_C_QUESTIONS,
];

export function mergeImportedQuestions(importedSets: { questions: Question[] }[]): Question[] {
  return [...QUESTIONS, ...importedSets.flatMap((set) => set.questions)];
}

export function getQuestionBySlug(slug: string): Question | undefined {
  return QUESTIONS.find((q) => q.slug === slug);
}

export function getQuestionById(id: string): Question | undefined {
  return QUESTIONS.find((q) => q.id === id);
}

export function getQuestionsByCategory(categoryId: string): Question[] {
  return QUESTIONS.filter((q) => q.categoryId === categoryId);
}

