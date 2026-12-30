"use client";

import { WifiOff } from "lucide-react";
import { useOnlineStatus } from "@/hooks/useOnlineStatus";

/** Quiet, non-blocking banner confirming the app still works offline —
 * reassurance, not an error state. */
export function NetworkStatusBanner() {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div className="flex items-center justify-center gap-2 bg-[var(--color-accent-soft)] px-4 py-2 text-xs font-medium text-[var(--color-accent)]">
      <WifiOff size={14} strokeWidth={2} />
      You&apos;re offline — showing saved questions and answers
    </div>
  );
}
