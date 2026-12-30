import { STORES } from "@/lib/constants";
import { dbGetAll, dbPut } from "@/lib/storage/db";
import type { PracticeResponse } from "@/lib/storage/progress";

export interface PracticeSessionRecord {
  sessionId: string;
  setId: string;
  difficulty: "all" | "easy" | "medium" | "hard";
  questionIds: string[];
  responses: Partial<Record<string, PracticeResponse>>;
  attempted: number;
  known: number;
  revision: number;
  didntKnow: number;
  completionPercentage: number;
  completedAt: number;
}

export async function getAllPracticeSessions(): Promise<PracticeSessionRecord[]> {
  return dbGetAll<PracticeSessionRecord>(STORES.practiceSessions);
}

export async function savePracticeSession(record: PracticeSessionRecord): Promise<void> {
  await dbPut(STORES.practiceSessions, record);
}
