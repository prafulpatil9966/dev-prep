"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_ITEMS } from "@/lib/navigation";
import { APP_NAME } from "@/lib/constants";
import { QuestionSearch } from "@/components/layout/QuestionSearch";
import { cn } from "@/lib/utils";

/** Fixed-width left navigation column shown at md+ (tablet/desktop),
 * replacing the mobile bottom tab bar. */
export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden w-64 shrink-0 border-r border-[var(--color-border)] md:flex md:flex-col">
      <div className="space-y-4 px-6 py-8">
        <Link href="/" className="font-serif text-xl font-semibold text-[var(--color-ink)]">
          {APP_NAME}
        </Link>
        <QuestionSearch className="w-full" />
      </div>
      <nav className="flex-1 px-3">
        <ul className="space-y-1">
          {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
            const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
            return (
              <li key={href}>
                <Link
                  href={href}
                  className={cn(
                    "flex items-center gap-3 rounded-full px-4 py-2.5 text-sm font-medium transition-colors",
                    active
                      ? "bg-[var(--color-accent-soft)] text-[var(--color-accent)]"
                      : "text-[var(--color-ink-muted)] hover:bg-[var(--color-accent-soft)] hover:text-[var(--color-ink)]"
                  )}
                  aria-current={active ? "page" : undefined}
                >
                  <Icon size={18} strokeWidth={active ? 2.25 : 1.75} />
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
