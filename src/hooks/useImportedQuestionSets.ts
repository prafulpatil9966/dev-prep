"use client";

import { useCallback, useEffect, useState } from "react";
import {
  getImportedQuestionSets,
  saveImportedQuestionSet,
} from "@/lib/storage/importedQuestionSets";
import type { QuestionSetDocument } from "@/types/question";

export function useImportedQuestionSets() {
  const [sets, setSets] = useState<QuestionSetDocument[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  const refresh = useCallback(async () => {
    try {
      setSets(await getImportedQuestionSets());
    } finally {
      setIsLoaded(true);
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const importSet = useCallback(async (set: QuestionSetDocument) => {
    await saveImportedQuestionSet(set);
    await refresh();
  }, [refresh]);

  return { sets, isLoaded, importSet, refresh };
}
