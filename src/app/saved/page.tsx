"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Bookmark } from "lucide-react";
import type { AgriInsight } from "@/lib/types";
import { InsightCard } from "@/components/feed/InsightCard";
import { useBookmarks } from "@/hooks/useBookmarks";

export default function SavedPage() {
  const [allInsights, setAllInsights] = useState<AgriInsight[]>([]);
  const [loading, setLoading] = useState(true);
  const { bookmarks, toggleBookmark, isLoaded } = useBookmarks();

  useEffect(() => {
    fetch("/api/feed")
      .then((res) => res.json())
      .then((data: AgriInsight[]) => {
        setAllInsights(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const savedInsights = allInsights.filter((i) => bookmarks.includes(i.id));

  return (
    <div className="min-h-full bg-[#F8F9FA] dark:bg-gray-950">
      <header className="sticky top-0 z-10 flex items-center gap-3 border-b border-gray-200 bg-white/90 px-4 py-4 backdrop-blur-sm dark:border-gray-800 dark:bg-gray-900/90">
        <Link
          href="/"
          className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-gray-800"
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <div>
          <h1 className="text-lg font-bold text-gray-900 dark:text-white">
            Saved Insights
          </h1>
          <p className="text-sm text-gray-500">
            {savedInsights.length} bookmarked
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-lg space-y-4 p-4">
        {loading || !isLoaded ? (
          <div className="flex justify-center py-20">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-[#2E7D32] border-t-transparent" />
          </div>
        ) : savedInsights.length === 0 ? (
          <div className="flex flex-col items-center gap-4 py-20 text-center">
            <Bookmark className="h-12 w-12 text-gray-300" />
            <p className="text-gray-500">No saved insights yet</p>
            <Link
              href="/"
              className="rounded-full bg-[#2E7D32] px-6 py-2 text-sm font-medium text-white dark:bg-[#81C784] dark:text-gray-900"
            >
              Browse Feed
            </Link>
          </div>
        ) : (
          savedInsights.map((insight) => (
            <div key={insight.id} className="h-[70vh]">
              <InsightCard
                insight={insight}
                isBookmarked={true}
                onToggleBookmark={() => toggleBookmark(insight.id)}
                showSwipeHint={false}
              />
            </div>
          ))
        )}
      </main>
    </div>
  );
}
