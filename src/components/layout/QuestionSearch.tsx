"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Search, X } from "lucide-react";
import { IconButton } from "@/components/ui/IconButton";
import { QUESTIONS } from "@/data/questions";
import { cn } from "@/lib/utils";

/** Icon-triggered, inline-expanding question search. Used in both the
 * mobile Header and the desktop Sidebar so search works everywhere. */
export function QuestionSearch({ className }: { className?: string }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  function close() {
    setOpen(false);
    setQuery("");
  }

  const trimmed = query.trim().toLowerCase();
  const results = trimmed
    ? QUESTIONS.filter((q) => q.question.toLowerCase().includes(trimmed)).slice(0, 6)
    : [];

  return (
    <div className={cn("relative", open && "flex-1", className)}>
      {!open ? (
        <IconButton aria-label="Search questions" onClick={() => setOpen(true)}>
          <Search size={20} />
        </IconButton>
      ) : (
        <>
          <div className="flex h-11 items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-paper-raised)] px-3">
            <Search size={16} className="shrink-0 text-[var(--color-ink-muted)]" />
            <input
              ref={inputRef}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={(event) => event.key === "Escape" && close()}
              placeholder="Search questions…"
              className="h-full w-full bg-transparent text-sm text-[var(--color-ink)] outline-none placeholder:text-[var(--color-ink-muted)]"
            />
            <button
              type="button"
              aria-label="Close search"
              onClick={close}
              className="flex shrink-0 items-center justify-center text-[var(--color-ink-muted)]"
            >
              <X size={16} />
            </button>
          </div>

          {trimmed.length > 0 && (
            <ul className="absolute inset-x-0 top-full z-30 mt-2 max-h-72 overflow-y-auto rounded-2xl border border-[var(--color-border)] bg-[var(--color-paper-raised)] shadow-lg">
              {results.length === 0 ? (
                <li className="px-4 py-3 text-sm text-[var(--color-ink-muted)]">No matches</li>
              ) : (
                results.map((q) => (
                  <li key={q.id}>
                    <Link
                      href={`/questions/${q.slug}`}
                      onClick={close}
                      className="block px-4 py-2.5 text-sm text-[var(--color-ink)] hover:bg-[var(--color-accent-soft)]"
                    >
                      {q.question}
                    </Link>
                  </li>
                ))
              )}
            </ul>
          )}
        </>
      )}
    </div>
  );
}
