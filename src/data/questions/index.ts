import type { Question } from "@/types/question";
import { SUPPLIED_QUESTIONS } from "@/data/questions/supplied";

/** Aggregated built-in question bank. Imported sets are merged at runtime
 * through QuestionSetDocument questions and must use the same data shape. */
export const QUESTIONS: Question[] = SUPPLIED_QUESTIONS;

export function mergeImportedQuestions(importedSets: { questions: Question[] }[]): Question[] {
  const unique = new Map<string, Question>();
  for (const question of [...QUESTIONS, ...importedSets.flatMap((set) => set.questions)]) {
    unique.set(question.id, question);
  }
  return Array.from(unique.values());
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

