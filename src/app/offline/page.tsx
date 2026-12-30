import Link from "next/link";
import { WifiOff } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { PageContainer } from "@/components/layout/PageContainer";
import { EmptyState } from "@/components/ui/EmptyState";

export const metadata = { title: "Offline" };

/** Served by the service worker when a navigation can't be fulfilled from
 * cache or the network — e.g. a question that was never opened while
 * online. */
export default function OfflinePage() {
  return (
    <PageContainer>
      <EmptyState
        icon={<WifiOff size={28} strokeWidth={1.5} />}
        title="You're offline"
        description="This page hasn't been saved to your device yet. Reconnect and open it once — it'll be available offline from then on."
      />
      <div className="mt-6 flex justify-center">
        <Link href="/"><Button variant="secondary">Go to saved home</Button></Link>
      </div>
    </PageContainer>
  );
}
