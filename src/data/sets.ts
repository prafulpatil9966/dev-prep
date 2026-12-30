import type { Question, QuestionDifficulty } from "@/types/question";
import { QUESTIONS } from "@/data/questions";

export interface QuestionSet {
  id: string;
  /** Short eyebrow label, e.g. "Set A". */
  label: string;
  title: string;
  description: string;
  /** Display-only curriculum numbering, e.g. "Questions 1–10". */
  rangeLabel: string;
  categoryId: string;
}

/**
 * The three curriculum modules the dashboard always shows. Each maps to a
 * category — as more questions are imported into that category, the set's
 * count and completion automatically grow with it.
 */
export const QUESTION_SETS: QuestionSet[] = [
  {
    id: "set-a",
    label: "Set A",
    title: "React Fundamentals",
    description: "Components, JSX, props, rendering and the virtual DOM.",
    rangeLabel: "Questions 1–10",
    categoryId: "core-react",
  },
  {
    id: "set-b",
    label: "Set B",
    title: "React Hooks",
    description: "useState, useEffect, custom hooks and the rules of hooks.",
    rangeLabel: "Questions 11–20",
    categoryId: "hooks",
  },
  {
    id: "set-c",
    label: "Set C",
    title: "JavaScript for React",
    description: "The JavaScript fundamentals every React interview assumes you know.",
    rangeLabel: "Questions 21–30",
    categoryId: "javascript-for-react",
  },
];

export function getSetQuestions(set: QuestionSet): Question[] {
  return QUESTIONS.filter((q) => q.setId === set.id || q.categoryId === set.categoryId);
}

/** Easy / Medium / Hard collections — built from whatever difficulty-tagged
 * content exists, so they appear on their own once that content is imported. */
export interface DifficultyCollection {
  id: QuestionDifficulty;
  title: string;
  description: string;
}

export const DIFFICULTY_COLLECTIONS: DifficultyCollection[] = [
  { id: "easy", title: "Easy", description: "Warm-up questions to build confidence." },
  { id: "medium", title: "Medium", description: "Everyday questions asked in most interviews." },
  { id: "hard", title: "Hard", description: "Deep-dive questions for senior-level interviews." },
];

export function getCollectionQuestions(collection: DifficultyCollection): Question[] {
  return QUESTIONS.filter((q) => q.difficulty === collection.id);
}
