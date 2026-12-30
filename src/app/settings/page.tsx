"use client";

import { useState, useSyncExternalStore } from "react";
import { PageContainer } from "@/components/layout/PageContainer";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { useProgress } from "@/hooks/useProgress";
import {
  getStoredFontSize,
  setStoredFontSize,
  subscribeToPreferences,
  type FontSizePreference,
} from "@/lib/storage/preferences";
import { resetAllBookmarks } from "@/lib/storage/progress";
import { cn } from "@/lib/utils";
import { APP_NAME } from "@/lib/constants";
import { useImportedQuestionSets } from "@/hooks/useImportedQuestionSets";
import { parseQuestionSetDocuments } from "@/lib/questions/importQuestionSet";

const FONT_SIZE_OPTIONS: { value: FontSizePreference; label: string }[] = [
  { value: "small", label: "Small" },
  { value: "medium", label: "Medium" },
  { value: "large", label: "Large" },
];

export default function SettingsPage() {
  const fontSize = useSyncExternalStore<FontSizePreference>(
    subscribeToPreferences,
    getStoredFontSize,
    () => "medium"
  );
  const { reset } = useProgress();
  const { sets, isLoaded: importsLoaded, importSet } = useImportedQuestionSets();
  const [resetDone, setResetDone] = useState(false);
  const [importStatus, setImportStatus] = useState("");

  function handleFontSizeChange(size: FontSizePreference) {
    setStoredFontSize(size);
  }


  async function handleResetProgress() {
    await reset();
    await resetAllBookmarks();
    setResetDone(true);
  }

  async function handleQuestionSetImport(file: File) {
    try {
      const importedSets = parseQuestionSetDocuments(await file.text(), `imported-${Date.now()}`);
      for (const set of importedSets) await importSet(set);
      const questionCount = importedSets.reduce((total, set) => total + set.questions.length, 0);
      setImportStatus(`Imported ${importedSets.length} set${importedSets.length === 1 ? "" : "s"} with ${questionCount} questions.`);
    } catch (error) {
      setImportStatus(error instanceof Error ? error.message : "Could not import this JSON file.");
    }
  }

  return (
    <PageContainer>
      <SectionHeading eyebrow="Preferences" title="Settings" />

      <div className="mt-8 space-y-4">
        <Card>
          <h3 className="font-serif text-base text-[var(--color-ink)]">Appearance</h3>
          <p className="mt-1 text-sm text-[var(--color-ink-muted)]">
            Choose a light or dark reading theme, or follow your device.
          </p>
          <div className="mt-4">
            <ThemeToggle />
          </div>
        </Card>

        <Card>
          <h3 className="font-serif text-base text-[var(--color-ink)]">Reading text size</h3>
          <p className="mt-1 text-sm text-[var(--color-ink-muted)]">
            Adjusts the size of question and answer text.
          </p>
          <div className="mt-4 inline-flex rounded-full border border-[var(--color-border)] bg-[var(--color-paper-raised)] p-1">
            {FONT_SIZE_OPTIONS.map(({ value, label }) => (
              <button
                key={value}
                type="button"
                aria-pressed={fontSize === value}
                onClick={() => handleFontSizeChange(value)}
                className={cn(
                  "min-h-9 rounded-full px-3 text-sm font-medium transition-colors",
                  fontSize === value
                    ? "bg-[var(--color-ink)] text-[var(--color-paper)]"
                    : "text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]"
                )}
              >
                {label}
              </button>
            ))}
          </div>
        </Card>

        <Card>
          <h3 className="font-serif text-base text-[var(--color-ink)]">Import question set</h3>
          <p className="mt-1 text-sm text-[var(--color-ink-muted)]">
            Import a JSON question-set file. Imported sets stay on this device.
          </p>
          <div className="mt-4">
            <input
              type="file"
              accept="application/json,.json"
              aria-label="Import question set JSON"
              onChange={(event) => {
                const file = event.target.files?.[0];
                if (file) void handleQuestionSetImport(file);
                event.target.value = "";
              }}
              className="block w-full text-sm text-[var(--color-ink-muted)] file:mr-3 file:min-h-11 file:rounded-full file:border-0 file:bg-[var(--color-ink)] file:px-4 file:text-sm file:font-medium file:text-[var(--color-paper)]"
            />
            {importStatus && <p className="mt-3 text-sm text-[var(--color-ink-muted)]">{importStatus}</p>}
            {importsLoaded && sets.length > 0 && (
              <p className="mt-2 text-xs text-[var(--color-ink-muted)]">
                {sets.length} imported set{sets.length === 1 ? "" : "s"} on this device.
              </p>
            )}
          </div>
        </Card>

        <Card>
          <h3 className="font-serif text-base text-[var(--color-ink)]">Your data</h3>
          <p className="mt-1 text-sm text-[var(--color-ink-muted)]">
            Progress and bookmarks are stored only on this device and are never sent anywhere.
          </p>
          <div className="mt-4">
            <Button variant="secondary" onClick={handleResetProgress}>
              Reset progress &amp; bookmarks
            </Button>
            {resetDone && (
              <p className="mt-2 text-xs text-[var(--color-ink-muted)]">Done — all cleared.</p>
            )}
          </div>
        </Card>

        <p className="pt-2 text-center text-xs text-[var(--color-ink-muted)]">
          {APP_NAME} · works fully offline
        </p>
      </div>
    </PageContainer>
  );
}
