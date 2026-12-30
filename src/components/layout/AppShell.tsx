import type { ReactNode } from "react";
import { Header } from "@/components/layout/Header";
import { Sidebar } from "@/components/layout/Sidebar";
import { BottomNav } from "@/components/layout/BottomNav";
import { NetworkStatusBanner } from "@/components/NetworkStatusBanner";

/** Top-level application frame: responsive nav (sidebar on tablet/desktop,
 * bottom tabs on mobile) wrapping every route's content. */
export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col md:flex-row">
      <Sidebar />
      <div className="flex min-h-dvh flex-1 flex-col">
        <Header />
        <NetworkStatusBanner />
        <main className="flex-1 pb-24 md:pb-10">{children}</main>
        <BottomNav />
      </div>
    </div>
  );
}
