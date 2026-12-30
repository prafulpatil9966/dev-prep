"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, Eye, RotateCcw, Target } from "lucide-react";
import Link from "next/link";
import { PageContainer } from "@/components/layout/PageContainer";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { EmptyState } from "@/components/ui/EmptyState";
import { useProgress } from "@/hooks/useProgress";
import { QUESTIONS } from "@/data/questions";
import { useImportedQuestionSets } from "@/hooks/useImportedQuestionSets";
import { QUESTION_SETS, getSetQuestions } from "@/data/sets";
import { getCategoryById } from "@/data/categories";
import { savePracticeSession, type PracticeSessionRecord } from "@/lib/storage/practiceSessions";
import type { QuestionDifficulty } from "@/types/question";
import type { PracticeResponse } from "@/lib/storage/progress";

interface ResultState {
  attempted: number;
  known: number;
  revision: number;
  didntKnow: number;
  responses: Partial<Record<string, PracticeResponse>>;
}

const emptyResults: ResultState = {
  attempted: 0,
  known: 0,
  revision: 0,
  didntKnow: 0,
  responses: {},
};

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[swapIndex]] = [copy[swapIndex], copy[index]];
  }
  return copy;
}

export default function PracticePage() {
  const { recordView, setResponse } = useProgress();
  const { sets: importedSets } = useImportedQuestionSets();
  const [setId, setSetId] = useState(QUESTION_SETS[0]?.id ?? "");
  const [difficulty, setDifficulty] = useState<"all" | QuestionDifficulty>("all");
  const [sessionQuestions, setSessionQuestions] = useState<typeof QUESTIONS>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [results, setResults] = useState<ResultState>(emptyResults);
  const [finished, setFinished] = useState(false);

  const currentQuestion = sessionQuestions[currentIndex];

  useEffect(() => {
    if (currentQuestion) void recordView(currentQuestion.id);
  }, [currentQuestion, recordView]);

  function startSession() {
    const selectedSet = QUESTION_SETS.find((set) => set.id === setId);
    const importedSet = importedSets.find((set) => set.id === setId);
    const setQuestions = importedSet
      ? importedSet.questions
      : selectedSet
        ? getSetQuestions(selectedSet)
        : QUESTIONS;
    const filtered = shuffle(
      setQuestions.filter((question) => difficulty === "all" || question.difficulty === difficulty)
    );
    setSessionQuestions(filtered);
    setCurrentIndex(0);
    setRevealed(false);
    setResults(emptyResults);
    setFinished(false);
  }

  async function finishSession(nextResults: ResultState) {
    setResults(nextResults);
    setFinished(true);
    const percentage = sessionQuestions.length
      ? Math.round((nextResults.attempted / sessionQuestions.length) * 100)
      : 0;
    const record: PracticeSessionRecord = {
      sessionId: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      setId,
      difficulty,
      questionIds: sessionQuestions.map((question) => question.id),
      responses: nextResults.responses,
      attempted: nextResults.attempted,
      known: nextResults.known,
      revision: nextResults.revision,
      didntKnow: nextResults.didntKnow,
      completionPercentage: percentage,
      completedAt: Date.now(),
    };
    await savePracticeSession(record);
  }

  async function answer(response: PracticeResponse) {
    if (!currentQuestion) return;
    await setResponse(currentQuestion.id, response);

    const nextResults = {
      attempted: results.attempted + 1,
      known: results.known + (response === "know" ? 1 : 0),
      revision: results.revision + (response === "revision" ? 1 : 0),
      didntKnow: results.didntKnow + (response === "didnt-know" ? 1 : 0),
      responses: { ...results.responses, [currentQuestion.id]: response },
    };

    if (currentIndex + 1 >= sessionQuestions.length) {
      await finishSession(nextResults);
    } else {
      setResults(nextResults);
      setCurrentIndex((index) => index + 1);
      setRevealed(false);
    }
  }

  function resetSession() {
    setSessionQuestions([]);
    setCurrentIndex(0);
    setRevealed(false);
    setResults(emptyResults);
    setFinished(false);
  }

  const completion = sessionQuestions.length
    ? Math.round((results.attempted / sessionQuestions.length) * 100)
    : 0;

  return (
    <PageContainer>
      {sessionQuestions.length === 0 || (!finished && !currentQuestion) ? (
        <>
          <SectionHeading
            eyebrow="Practice"
            title="Start a practice session"
            description="Choose a set and difficulty, then answer one question at a time."
          />
          {QUESTIONS.length === 0 ? (
            <div className="mt-8">
              <EmptyState
                icon={<Target size={28} strokeWidth={1.5} />}
                title="No questions available"
                description="Add questions to the bank to begin practicing."
              />
            </div>
          ) : (
            <Card className="mt-8">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="grid gap-2 text-sm font-medium text-[var(--color-ink)]">
                  Question set
                  <select
                    value={setId}
                    onChange={(event) => setSetId(event.target.value)}
                    className="min-h-11 rounded-lg border border-[var(--color-border)] bg-[var(--color-paper)] px-3 text-[var(--color-ink)]"
                  >
                    {QUESTION_SETS.map((set) => (
                      <option key={set.id} value={set.id}>{set.label} - {set.title}</option>
                    ))}
                    {importedSets.map((set) => (
                      <option key={set.id} value={set.id}>{set.label} - {set.title}</option>
                    ))}
                  </select>
                </label>

                <label className="grid gap-2 text-sm font-medium text-[var(--color-ink)]">
                  Difficulty
                  <select
                    value={difficulty}
                    onChange={(event) => setDifficulty(event.target.value as "all" | QuestionDifficulty)}
                    className="min-h-11 rounded-lg border border-[var(--color-border)] bg-[var(--color-paper)] px-3 text-[var(--color-ink)]"
                  >
                    <option value="all">All difficulties</option>
                    <option value="easy">Easy</option>
                    <option value="medium">Medium</option>
                    <option value="hard">Hard</option>
                  </select>
                </label>
              </div>
              <Button className="mt-6" size="lg" onClick={startSession}>
                <Target size={18} />
                Start random session
              </Button>
            </Card>
          )}
        </>
      ) : finished ? (
        <>
          <SectionHeading
            eyebrow="Session complete"
            title="Practice summary"
            description="Your results are saved locally for the next revision pass."
          />
          <Card className="mt-8">
            <div className="mb-5 flex items-center gap-3">
              <CheckCircle2 size={28} className="text-[var(--color-accent)]" />
              <div>
                <div className="font-serif text-2xl text-[var(--color-ink)]">{completion}% complete</div>
                <div className="text-sm text-[var(--color-ink-muted)]">{results.attempted} of {sessionQuestions.length} attempted</div>
              </div>
            </div>
            <ProgressBar value={results.attempted} total={sessionQuestions.length} label="Session progress" />
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="rounded-lg border border-[var(--color-border)] p-4">
                <div className="text-2xl font-semibold">{results.known}</div>
                <div className="text-sm text-[var(--color-ink-muted)]">Know it</div>
              </div>
              <div className="rounded-lg border border-[var(--color-border)] p-4">
                <div className="text-2xl font-semibold">{results.revision}</div>
                <div className="text-sm text-[var(--color-ink-muted)]">Need revision</div>
              </div>
              <div className="rounded-lg border border-[var(--color-border)] p-4">
                <div className="text-2xl font-semibold">{results.didntKnow}</div>
                <div className="text-sm text-[var(--color-ink-muted)]">Didn&apos;t know</div>
              </div>
            </div>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Button onClick={resetSession} variant="secondary"><RotateCcw size={18} />Practice again</Button>
              <Link href="/revision" className="inline-flex"><Button variant="ghost">Open revision mode</Button></Link>
            </div>
          </Card>
        </>
      ) : (
        <>
          <SectionHeading
            eyebrow={`Question ${currentIndex + 1} of ${sessionQuestions.length}`}
            title="Think before answering"
            description="Take a moment to explain the answer in your own words."
          />
          <Card className="mt-8">
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="accent">{getCategoryById(currentQuestion.categoryId)?.title}</Badge>
              <Badge>{currentQuestion.difficulty}</Badge>
            </div>
            <h2 className="mt-5 font-serif text-2xl leading-snug text-[var(--color-ink)] sm:text-3xl">
              {currentQuestion.question}
            </h2>
            {revealed && (
              <div className="mt-7 border-t border-[var(--color-border)] pt-6">
                <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-[var(--color-ink-muted)]">Suggested answer</div>
                <div className="prose"><p>{currentQuestion.answer}</p></div>
              </div>
            )}
            {!revealed ? (
              <Button className="mt-8" size="lg" onClick={() => setRevealed(true)}>
                <Eye size={18} />Reveal answer
              </Button>
            ) : (
              <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
                <Button onClick={() => void answer("know")}>Know it</Button>
                <Button variant="secondary" onClick={() => void answer("revision")}>Need revision</Button>
                <Button variant="ghost" onClick={() => void answer("didnt-know")}>Didn&apos;t know</Button>
              </div>
            )}
          </Card>
          <div className="mt-5">
            <ProgressBar value={currentIndex} total={sessionQuestions.length} label="Questions" />
          </div>
        </>
      )}
    </PageContainer>
  );
}
