"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  getAllProgress,
  recordQuestionViewed,
  resetAllProgress,
  setQuestionCompleted,
  setPracticeResponse,
  clearPracticeResponse,
  type PracticeResponse,
  type ProgressRecord,
} from "@/lib/storage/progress";

const RECENT_LIMIT = 8;

export function useProgress() {
  const [records, setRecords] = useState<ProgressRecord[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  const refresh = useCallback(async () => {
    try {
      setRecords(await getAllProgress());
    } finally {
      setIsLoaded(true);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const viewedIds = useMemo(() => new Set(records.map((r) => r.questionId)), [records]);
  const completedIds = useMemo(
    () => new Set(records.filter((r) => r.completed).map((r) => r.questionId)),
    [records]
  );

  const isViewed = useCallback((questionId: string) => viewedIds.has(questionId), [viewedIds]);
  const isCompleted = useCallback(
    (questionId: string) => completedIds.has(questionId),
    [completedIds]
  );

  const recordView = useCallback(
    async (questionId: string) => {
      await recordQuestionViewed(questionId);
      await refresh();
    },
    [refresh]
  );

  const toggleCompleted = useCallback(
    async (questionId: string) => {
      await setQuestionCompleted(questionId, !completedIds.has(questionId));
      await refresh();
    },
    [completedIds, refresh]
  );

  const responseByQuestionId = useMemo(
    () =>
      new Map(
        records
          .filter((record): record is ProgressRecord & { practiceResponse: PracticeResponse } =>
            Boolean(record.practiceResponse)
          )
          .map((record) => [record.questionId, record.practiceResponse])
      ),
    [records]
  );

  const setResponse = useCallback(
    async (questionId: string, response: PracticeResponse) => {
      await setPracticeResponse(questionId, response);
      await refresh();
    },
    [refresh]
  );

  const clearResponse = useCallback(
    async (questionId: string) => {
      await clearPracticeResponse(questionId);
      await refresh();
    },
    [refresh]
  );

  const reset = useCallback(async () => {
    await resetAllProgress();
    await refresh();
  }, [refresh]);

  const dismissedRevisionIds = useMemo(
    () => new Set(records.filter((record) => record.revisionDismissed).map((record) => record.questionId)),
    [records]
  );

  const recentlyViewed = useMemo(
    () => [...records].sort((a, b) => b.viewedAt - a.viewedAt).slice(0, RECENT_LIMIT),
    [records]
  );

  const recentlyCompleted = useMemo(
    () =>
      records
        .filter((r) => r.completed)
        .sort((a, b) => (b.completedAt ?? 0) - (a.completedAt ?? 0))
        .slice(0, RECENT_LIMIT),
    [records]
  );

  return {
    records,
    isLoaded,
    viewedIds,
    completedIds,
    isViewed,
    isCompleted,
    recordView,
    toggleCompleted,
    responseByQuestionId,
    dismissedRevisionIds,
    setResponse,
    clearResponse,
    reset,
    recentlyViewed,
    recentlyCompleted,
    refresh,
  };
}

