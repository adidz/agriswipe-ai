"use client";

import type { AgriInsight } from "@/lib/types";
import { CategoryBadge } from "@/components/ui/CategoryBadge";
import { ConfidenceScore } from "@/components/ui/ConfidenceScore";
import { BookmarkButton } from "@/components/ui/BookmarkButton";
import { SwipeIndicator } from "./SwipeIndicator";

interface InsightCardProps {
  insight: AgriInsight;
  isBookmarked: boolean;
  onToggleBookmark: () => void;
  showSwipeHint?: boolean;
}

function RiskBadge({ level }: { level: string }) {
  const colors: Record<string, string> = {
    Low: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300",
    Medium:
      "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300",
    High: "bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-300",
  };

  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-semibold ${colors[level] ?? colors.Low}`}
    >
      {level} Risk
    </span>
  );
}

export function InsightCard({
  insight,
  isBookmarked,
  onToggleBookmark,
  showSwipeHint = true,
}: InsightCardProps) {
  const { aiSummary } = insight;

  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden rounded-3xl bg-white shadow-xl dark:bg-gray-900">
      <div className="absolute top-4 right-4 z-10">
        <BookmarkButton
          isBookmarked={isBookmarked}
          onToggle={onToggleBookmark}
        />
      </div>

      <div className="flex flex-1 flex-col justify-between p-6 pt-8 sm:p-8">
        <div className="space-y-5">
          <div className="flex items-center gap-3">
            <CategoryBadge category={insight.category} />
            <RiskBadge level={aiSummary.riskLevel} />
          </div>

          <h2 className="text-2xl leading-tight font-bold tracking-tight text-gray-900 sm:text-3xl dark:text-white">
            {insight.headline}
          </h2>

          <div className="space-y-4">
            <div>
              <p className="mb-1.5 text-xs font-semibold tracking-wider text-[#2E7D32] uppercase dark:text-[#81C784]">
                AI Summary
              </p>
              <p className="text-base leading-relaxed text-gray-700 dark:text-gray-300">
                {aiSummary.summary}
              </p>
            </div>

            <div className="rounded-2xl bg-[#F8F9FA] p-4 dark:bg-gray-800/60">
              <p className="mb-1.5 text-xs font-semibold tracking-wider text-gray-500 uppercase dark:text-gray-400">
                Farmer Impact
              </p>
              <p className="text-sm leading-relaxed text-gray-800 dark:text-gray-200">
                {aiSummary.farmerImpact}
              </p>
            </div>

            <div className="rounded-2xl bg-[#F8F9FA] p-4 dark:bg-gray-800/60">
              <p className="mb-1.5 text-xs font-semibold tracking-wider text-gray-500 uppercase dark:text-gray-400">
                Market Impact
              </p>
              <p className="text-sm leading-relaxed text-gray-800 dark:text-gray-200">
                {aiSummary.marketImpact}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold tracking-wider text-gray-400 uppercase">
                Source
              </p>
              <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                {insight.source}
              </p>
            </div>
            <div className="text-right">
              <p className="mb-1 text-xs font-semibold tracking-wider text-gray-400 uppercase">
                Confidence
              </p>
              <ConfidenceScore score={insight.confidence} />
            </div>
          </div>

          {showSwipeHint && <SwipeIndicator />}
        </div>
      </div>
    </div>
  );
}
