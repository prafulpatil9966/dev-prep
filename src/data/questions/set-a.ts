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
    setId: "set-a",
    setPosition,
    categoryId: "core-react",
    difficulty,
    topic,
    question: `[Original question missing] - ${topic}`,
    answer: "[PLACEHOLDER] The original answer is unavailable. Import the original set JSON or add the preserved source content.",
    explanation: "This item is present to preserve the reference outline. No original question text or answer was available in the workspace.",
    revisionNotes: `[PLACEHOLDER] Revision notes unavailable for: ${topic}.`,
    contentStatus: "placeholder",
    tags: ["set-a", "placeholder", "fundamentals"],
  };
}

export const SET_A_QUESTIONS: Question[] = [
  placeholder(1, "React fundamentals", "set-a-01", "set-a-original-question-01", "easy"),
  placeholder(2, "Library vs framework", "set-a-02", "set-a-original-question-02", "easy"),
  placeholder(3, "JSX", "set-a-03", "set-a-original-question-03", "easy"),
  placeholder(5, "Functional vs class components", "set-a-05", "set-a-original-question-05", "medium"),
  placeholder(6, "Props and state", "set-a-06", "set-a-original-question-06", "easy"),
  placeholder(7, "Controlled and uncontrolled components", "set-a-07", "set-a-original-question-07", "medium"),
  placeholder(8, "Keys in React lists", "set-a-08", "set-a-original-question-08", "medium"),
  placeholder(9, "Unspecified original question 9", "set-a-09", "set-a-original-question-09", "medium"),
  placeholder(10, "Unspecified original question 10", "set-a-10", "set-a-original-question-10", "hard"),
];
