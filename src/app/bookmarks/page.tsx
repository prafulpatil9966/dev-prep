"use client";

import Link from "next/link";
import { Bookmark } from "lucide-react";
import { PageContainer } from "@/components/layout/PageContainer";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { EmptyState } from "@/components/ui/EmptyState";
import { Button } from "@/components/ui/Button";
import { useBookmarks } from "@/hooks/useBookmarks";
import { QUESTIONS } from "@/data/questions";
import { getCategoryById } from "@/data/categories";

export default function BookmarksPage() {
  const { bookmarkedIds, isLoaded } = useBookmarks();
  const bookmarkedQuestions = QUESTIONS.filter((q) => bookmarkedIds.has(q.id));

  return (
    <PageContainer>
      <SectionHeading
        eyebrow="Saved"
        title="Bookmarks"
        description="Questions you've saved for later review, stored only on this device."
      />

      <div className="mt-8 space-y-3">
        {isLoaded && bookmarkedQuestions.length === 0 && (
          <EmptyState
            icon={<Bookmark size={28} strokeWidth={1.5} />}
            title="No bookmarks yet"
            description="Tap the bookmark icon on any question to save it here for quick access, even offline."
            action={
              <Link href="/questions">
                <Button variant="secondary">Browse questions</Button>
              </Link>
            }
          />
        )}

        {bookmarkedQuestions.map((item) => (
          <Card key={item.id} href={`/questions/${item.slug}`}>
            <h3 className="font-serif text-base text-[var(--color-ink)]">{item.question}</h3>
            <Badge className="mt-3">{getCategoryById(item.categoryId)?.title}</Badge>
          </Card>
        ))}
      </div>
    </PageContainer>
  );
}
