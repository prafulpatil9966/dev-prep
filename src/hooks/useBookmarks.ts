"use client";

import { useCallback, useEffect, useState } from "react";
import { addBookmark, getAllBookmarks, removeBookmark } from "@/lib/storage/bookmarks";

export function useBookmarks() {
  const [bookmarkedIds, setBookmarkedIds] = useState<Set<string>>(new Set());
  const [isLoaded, setIsLoaded] = useState(false);

  const refresh = useCallback(async () => {
    try {
      const records = await getAllBookmarks();
      setBookmarkedIds(new Set(records.map((record) => record.questionId)));
    } finally {
      setIsLoaded(true);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const isBookmarked = useCallback(
    (questionId: string) => bookmarkedIds.has(questionId),
    [bookmarkedIds]
  );

  const toggleBookmark = useCallback(
    async (questionId: string) => {
      if (bookmarkedIds.has(questionId)) {
        await removeBookmark(questionId);
      } else {
        await addBookmark(questionId);
      }
      await refresh();
    },
    [bookmarkedIds, refresh]
  );

  return { bookmarkedIds, isBookmarked, toggleBookmark, isLoaded, refresh };
}
