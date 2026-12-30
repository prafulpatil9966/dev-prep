import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface PageContainerProps {
  children: ReactNode;
  className?: string;
}

/** Centers content in a comfortable reading measure on large screens while
 * staying edge-to-edge (with padding) on mobile. */
export function PageContainer({ children, className }: PageContainerProps) {
  return (
    <div className={cn("mx-auto w-full max-w-2xl px-5 py-6 sm:px-8", className)}>
      {children}
    </div>
  );
}
