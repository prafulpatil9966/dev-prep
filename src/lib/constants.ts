export const APP_NAME = "DevPrep";
export const APP_SHORT_NAME = "DevPrep";
export const APP_DESCRIPTION =
  "A premium, offline-first companion for reading and reviewing React interview questions and answers.";

/** localStorage keys — small, synchronous, user preferences only. */
export const STORAGE_KEYS = {
  theme: "rip.theme",
  fontSize: "rip.font-size",
} as const;

/** IndexedDB configuration — larger, queryable user data. */
export const DB_NAME = "react-interview-prep";
export const DB_VERSION = 3;
export const STORES = {
  bookmarks: "bookmarks",
  progress: "progress",
  practiceSessions: "practiceSessions",
  importedQuestionSets: "importedQuestionSets",
} as const;
