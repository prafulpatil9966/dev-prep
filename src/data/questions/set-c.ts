import type { Question } from "@/types/question";

function placeholder(
  setPosition: number,
  topic: string,
  id: string,
  slug: string,
  difficulty: Question["difficulty"] = "medium"
): Question {
  return {
    id,
    slug,
    setId: "set-c",
    setPosition,
    categoryId: "javascript-for-react",
    difficulty,
    topic,
    question: `[Original question missing] - ${topic}`,
    answer: "[PLACEHOLDER] The original answer is unavailable. Import the original set JSON or add the preserved source content.",
    explanation: "This item is present to preserve the reference outline. No original question text or answer was available in the workspace.",
    revisionNotes: `[PLACEHOLDER] Revision notes unavailable for: ${topic}.`,
    contentStatus: "placeholder",
    tags: ["set-c", "placeholder", "javascript"],
  };
}

export const SET_C_QUESTIONS: Question[] = [
  placeholder(1, "var, let and const", "set-c-01", "set-c-original-question-01", "easy"),
  placeholder(2, "== vs ===", "set-c-02", "set-c-original-question-02", "easy"),
  placeholder(4, "Closures", "set-c-04", "set-c-original-question-04", "medium"),
  placeholder(5, "Array methods", "set-c-05", "set-c-original-question-05", "medium"),
  placeholder(6, "Promises", "set-c-06", "set-c-original-question-06", "medium"),
  placeholder(7, "Async/await", "set-c-07", "set-c-original-question-07", "medium"),
  placeholder(8, "null vs undefined", "set-c-08", "set-c-original-question-08", "easy"),
  placeholder(9, "Destructuring", "set-c-09", "set-c-original-question-09", "medium"),
  placeholder(10, "Spread vs Rest", "set-c-10", "set-c-original-question-10", "medium"),
  placeholder(11, "Shallow vs deep copy", "set-c-11", "set-c-original-question-11", "hard"),
];
