import { PageContainer } from "@/components/layout/PageContainer";

export default function Loading() {
  return (
    <PageContainer>
      <div aria-label="Loading" role="status" className="mt-4 animate-pulse space-y-5">
        <div className="h-4 w-24 rounded-full bg-[var(--color-border)]" />
        <div className="h-9 w-3/4 rounded-lg bg-[var(--color-border)]" />
        <div className="mt-8 space-y-3">
          <div className="h-24 rounded-lg bg-[var(--color-border)]/70" />
          <div className="h-24 rounded-lg bg-[var(--color-border)]/70" />
        </div>
      </div>
    </PageContainer>
  );
}
