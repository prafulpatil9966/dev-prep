import source from "@/data/questions/react-interview-questions.json";
import type { Question, QuestionSetDocument } from "@/types/question";

interface RawQuestion {
  id: string;
  slug: string;
  setPosition: number;
  difficulty: Question["difficulty"];
  topic: string;
  question: string;
  answer: string;
  explanation: string;
  codeExample?: string;
  revisionNotes: string;
  contentStatus: Question["contentStatus"];
  tags?: string[];
}

interface RawSet {
  id: string;
  label: string;
  title: string;
  description: string;
  rangeLabel: string;
  categoryId: string;
  questions: RawQuestion[];
}

interface RawQuestionBank {
  sets: RawSet[];
}

const bank = source as RawQuestionBank;

export const SUPPLIED_SETS: QuestionSetDocument[] = bank.sets.map((set) => ({
  id: set.id,
  label: set.label,
  title: set.title,
  description: set.description,
  rangeLabel: set.rangeLabel,
  categoryId: set.categoryId,
  questions: set.questions.map((question) => ({
    ...question,
    setId: set.id,
    categoryId: set.categoryId,
  })),
}));

export const SUPPLIED_QUESTIONS: Question[] = SUPPLIED_SETS.flatMap((set) => set.questions);
