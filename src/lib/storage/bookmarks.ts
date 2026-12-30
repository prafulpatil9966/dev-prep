import { STORES } from "@/lib/constants";
import { dbDelete, dbGetAll, dbPut } from "@/lib/storage/db";

export interface BookmarkRecord {
  questionId: string;
  bookmarkedAt: number;
}

export async function getAllBookmarks(): Promise<BookmarkRecord[]> {
  return dbGetAll<BookmarkRecord>(STORES.bookmarks);
}

export async function addBookmark(questionId: string): Promise<void> {
  await dbPut<BookmarkRecord>(STORES.bookmarks, { questionId, bookmarkedAt: Date.now() });
}

export async function removeBookmark(questionId: string): Promise<void> {
  await dbDelete(STORES.bookmarks, questionId);
}
