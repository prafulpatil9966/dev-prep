import Link from "next/link";
import { Settings } from "lucide-react";
import { APP_SHORT_NAME } from "@/lib/constants";
import { IconButton } from "@/components/ui/IconButton";
import { QuestionSearch } from "@/components/layout/QuestionSearch";

/** Mobile-only top bar. Desktop/tablet shows the brand in the Sidebar
 * instead, so this is hidden at md+. */
export function Header() {
  return (
    <header
      className="sticky top-0 z-20 border-b border-[var(--color-border)] bg-[var(--color-paper)]/90 backdrop-blur-sm md:hidden"
      style={{ paddingTop: "var(--safe-top)" }}
    >
      <div className="flex h-14 items-center gap-2 px-5">
        <Link
          href="/"
          className="shrink-0 truncate font-serif text-lg font-semibold text-[var(--color-ink)]"
        >
          {APP_SHORT_NAME}
        </Link>
        <div className="flex flex-1 items-center justify-end gap-1">
          <QuestionSearch />
          <IconButton href="/settings" aria-label="Settings">
            <Settings size={20} />
          </IconButton>
        </div>
      </div>
    </header>
  );
}

