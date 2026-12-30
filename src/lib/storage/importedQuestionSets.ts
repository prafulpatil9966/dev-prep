import { STORES } from "@/lib/constants";
import { dbClear, dbGetAll, dbPut } from "@/lib/storage/db";
import type { QuestionSetDocument } from "@/types/question";

export async function getImportedQuestionSets(): Promise<QuestionSetDocument[]> {
  return dbGetAll<QuestionSetDocument>(STORES.importedQuestionSets);
}

export async function saveImportedQuestionSet(set: QuestionSetDocument): Promise<void> {
  await dbPut(STORES.importedQuestionSets, set);
}

export async function clearImportedQuestionSets(): Promise<void> {
  await dbClear(STORES.importedQuestionSets);
}
