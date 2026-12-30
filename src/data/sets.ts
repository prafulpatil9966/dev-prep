import type { Question, QuestionDifficulty } from "@/types/question";
import { SUPPLIED_QUESTIONS, SUPPLIED_SETS } from "@/data/questions/supplied";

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
export const QUESTION_SETS: QuestionSet[] = SUPPLIED_SETS.map((set) => ({
  id: set.id,
  label: set.label,
  title: set.title,
  description: set.description,
  rangeLabel: set.rangeLabel,
  categoryId: set.categoryId,
}));

export function getSetQuestions(set: QuestionSet): Question[] {
  return SUPPLIED_QUESTIONS.filter((q) => q.setId === set.id || q.categoryId === set.categoryId);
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
  return SUPPLIED_QUESTIONS.filter((q) => q.difficulty === collection.id);
}
