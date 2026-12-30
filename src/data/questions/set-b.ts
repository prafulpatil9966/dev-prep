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
    setId: "set-b",
    setPosition,
    categoryId: "hooks",
    difficulty,
    topic,
    question: `[Original question missing] - ${topic}`,
    answer: "[PLACEHOLDER] The original answer is unavailable. Import the original set JSON or add the preserved source content.",
    explanation: "This item is present to preserve the reference outline. No original question text or answer was available in the workspace.",
    revisionNotes: `[PLACEHOLDER] Revision notes unavailable for: ${topic}.`,
    contentStatus: "placeholder",
    tags: ["set-b", "placeholder", "hooks"],
  };
}

export const SET_B_QUESTIONS: Question[] = [
  placeholder(1, "What are Hooks?", "set-b-01", "set-b-original-question-01", "easy"),
  placeholder(2, "useState", "set-b-02", "set-b-original-question-02", "easy"),
  placeholder(3, "useEffect", "set-b-03", "set-b-original-question-03", "medium"),
  placeholder(5, "Cleanup functions", "set-b-05", "set-b-original-question-05", "medium"),
  placeholder(6, "Rules of Hooks", "set-b-06", "set-b-original-question-06", "medium"),
  placeholder(7, "useRef vs useState", "set-b-07", "set-b-original-question-07", "medium"),
  placeholder(8, "useContext", "set-b-08", "set-b-original-question-08", "medium"),
  placeholder(9, "Prop drilling", "set-b-09", "set-b-original-question-09", "medium"),
  placeholder(10, "Related practical Hooks concepts", "set-b-10", "set-b-original-question-10", "hard"),
];
