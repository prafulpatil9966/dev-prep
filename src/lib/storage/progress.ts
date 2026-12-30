import { STORES } from "@/lib/constants";
import { dbClear, dbGet, dbGetAll, dbPut } from "@/lib/storage/db";

export type PracticeResponse = "know" | "revision" | "didnt-know";

export interface ProgressRecord {
  questionId: string;
  viewedAt: number;
  completed: boolean;
  completedAt?: number;
  practiceResponse?: PracticeResponse;
  practiceResponseAt?: number;
  revisionDismissed?: boolean;
}

export async function getAllProgress(): Promise<ProgressRecord[]> {
  return dbGetAll<ProgressRecord>(STORES.progress);
}

/** Called every time a question is opened. Preserves the `completed` flag
 * if one already exists, so re-reading a question never un-completes it. */
export async function recordQuestionViewed(questionId: string): Promise<void> {
  const existing = await dbGet<ProgressRecord>(STORES.progress, questionId);
  await dbPut<ProgressRecord>(STORES.progress, {
    ...existing,
    questionId,
    viewedAt: Date.now(),
    completed: existing?.completed ?? false,
    completedAt: existing?.completedAt,
  });
}

export async function setQuestionCompleted(questionId: string, completed: boolean): Promise<void> {
  const existing = await dbGet<ProgressRecord>(STORES.progress, questionId);
  await dbPut<ProgressRecord>(STORES.progress, {
    ...existing,
    questionId,
    viewedAt: existing?.viewedAt ?? Date.now(),
    completed,
    completedAt: completed ? Date.now() : undefined,
  });
}

export async function setPracticeResponse(
  questionId: string,
  practiceResponse: PracticeResponse
): Promise<void> {
  const existing = await dbGet<ProgressRecord>(STORES.progress, questionId);
  await dbPut<ProgressRecord>(STORES.progress, {
    ...existing,
    questionId,
    viewedAt: existing?.viewedAt ?? Date.now(),
    completed: existing?.completed ?? practiceResponse === "know",
    completedAt:
      practiceResponse === "know" ? existing?.completedAt ?? Date.now() : existing?.completedAt,
    practiceResponse,
    practiceResponseAt: Date.now(),
    revisionDismissed: false,
  });
}

export async function clearPracticeResponse(questionId: string): Promise<void> {
  const existing = await dbGet<ProgressRecord>(STORES.progress, questionId);
  await dbPut<ProgressRecord>(STORES.progress, {
    ...existing,
    questionId,
    viewedAt: existing?.viewedAt ?? Date.now(),
    completed: existing?.completed ?? false,
    practiceResponse: undefined,
    practiceResponseAt: undefined,
    revisionDismissed: true,
  });
}

export async function resetAllProgress(): Promise<void> {
  await dbClear(STORES.progress);
}

export async function resetAllBookmarks(): Promise<void> {
  await dbClear(STORES.bookmarks);
}

