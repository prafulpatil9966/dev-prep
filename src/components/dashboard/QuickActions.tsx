import Link from "next/link";
import { BookMarked, ListChecks, PlayCircle, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

interface QuickActionsProps {
  continueHref: string;
}

const baseAction = {
  className:
    "flex flex-col items-center gap-2 rounded-2xl border border-[var(--color-border)] bg-[var(--color-paper-raised)] px-3 py-4 text-center transition-colors hover:border-[var(--color-accent)]",
};

export function QuickActions({ continueHref }: QuickActionsProps) {
  const actions = [
    { href: continueHref, label: "Continue Learning", icon: PlayCircle },
    { href: "/practice", label: "Practice Questions", icon: ListChecks },
    { href: "/bookmarks", label: "Bookmarked Questions", icon: BookMarked },
    { href: "/revision", label: "Revision Mode", icon: RotateCcw },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {actions.map(({ href, label, icon: Icon }) => (
        <Link key={label} href={href} className={cn(baseAction.className)}>
          <Icon size={22} className="text-[var(--color-accent)]" strokeWidth={1.75} />
          <span className="text-xs font-medium text-[var(--color-ink)]">{label}</span>
        </Link>
      ))}
    </div>
  );
}
