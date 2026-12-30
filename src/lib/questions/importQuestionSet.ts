import type { Question, QuestionSetDocument } from "@/types/question";

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function parseQuestionSetDocuments(json: string, setIdFallback: string): QuestionSetDocument[] {
  const parsed: unknown = JSON.parse(json);
  if (isRecord(parsed) && Array.isArray(parsed.sets)) {
    return parsed.sets.map((set, setIndex) =>
      parseQuestionSetJson(JSON.stringify(set), `${setIdFallback}-${setIndex + 1}`)
    );
  }
  return [parseQuestionSetJson(json, setIdFallback)];
}

export function parseQuestionSetJson(json: string, setIdFallback: string): QuestionSetDocument {
  const parsed: unknown = JSON.parse(json);
  if (!isRecord(parsed)) throw new Error("The JSON root must be an object.");

  const id = typeof parsed.id === "string" ? parsed.id : setIdFallback;
  const title = typeof parsed.title === "string" ? parsed.title : "Imported question set";
  const label = typeof parsed.label === "string" ? parsed.label : title;
  const description = typeof parsed.description === "string" ? parsed.description : "Imported locally from JSON.";
  const rangeLabel = typeof parsed.rangeLabel === "string" ? parsed.rangeLabel : "Imported questions";
  const categoryId = typeof parsed.categoryId === "string" ? parsed.categoryId : "imported";

  if (!Array.isArray(parsed.questions) || parsed.questions.length === 0) {
    throw new Error("The JSON file must include a non-empty questions array.");
  }

  const questions: Question[] = parsed.questions.map((raw, index): Question => {
    if (!isRecord(raw)) throw new Error(`Question ${index + 1} must be an object.`);

    const topic = typeof raw.topic === "string" ? raw.topic : "General";
    const question = typeof raw.question === "string" ? raw.question : "";
    const answer = typeof raw.answer === "string" ? raw.answer : "";
    if (!question) throw new Error(`Question ${index + 1} is missing question text.`);

    const difficulty = raw.difficulty === "easy" || raw.difficulty === "medium" || raw.difficulty === "hard"
      ? raw.difficulty
      : "medium";
    const suppliedSlug = typeof raw.slug === "string" ? raw.slug : "";

    return {
      id: typeof raw.id === "string" ? raw.id : `${id}-q-${index + 1}`,
      slug: suppliedSlug || `${slugify(id)}-${slugify(question)}`,
      setId: id,
      setPosition: typeof raw.setPosition === "number" ? raw.setPosition : index + 1,
      categoryId,
      difficulty,
      topic,
      question,
      answer,
      explanation: typeof raw.explanation === "string"
        ? raw.explanation
        : "No explanation was provided in the imported JSON.",
      codeExample: typeof raw.codeExample === "string" ? raw.codeExample : undefined,
      revisionNotes: typeof raw.revisionNotes === "string"
        ? raw.revisionNotes
        : "No revision notes were provided in the imported JSON.",
      contentStatus:
        raw.contentStatus === "original"
          ? "original"
          : raw.contentStatus === "enhanced"
            ? "enhanced"
            : "placeholder",
      tags: Array.isArray(raw.tags)
        ? raw.tags.filter((tag): tag is string => typeof tag === "string")
        : [id, "imported"],
    };
  });

  return { id, label, title, description, rangeLabel, categoryId, questions };
}
