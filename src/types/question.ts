/** Difficulty doubles as the "Easy / Medium / Hard" collection grouping. */
export type QuestionDifficulty = "easy" | "medium" | "hard";

export interface Category {
  id: string;
  title: string;
  description: string;
  /** lucide-react icon name, resolved by the UI layer */
  icon: string;
}

export type QuestionContentStatus = "original" | "enhanced" | "placeholder";

export interface Question {
  id: string;
  slug: string;
  setId: string;
  setPosition: number;
  categoryId: Category["id"];
  difficulty: QuestionDifficulty;
  topic: string;
  question: string;
  /** Plain text / light markup rendered inside the `.prose` reading styles. */
  answer: string;
  explanation: string;
  codeExample?: string;
  revisionNotes: string;
  contentStatus: QuestionContentStatus;
  tags?: string[];
}

export interface QuestionSetDocument {
  id: string;
  label: string;
  title: string;
  description: string;
  rangeLabel: string;
  categoryId: string;
  questions: Question[];
}
