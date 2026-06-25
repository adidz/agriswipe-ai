"use client";

import { useEffect, useMemo, useState } from "react";
import type { AgriInsight } from "@/lib/types";
import { SwipeFeed } from "@/components/feed/SwipeFeed";
import { FloatingActions } from "@/components/ui/FloatingActions";
import { FilterPanel } from "@/components/ui/FilterPanel";
import { AlertSubscribe } from "@/components/ui/AlertSubscribe";
import { useFilters } from "@/hooks/useFilters";
import { useAlerts } from "@/hooks/useAlerts";
import { useBookmarks } from "@/hooks/useBookmarks";

export function FeedApp() {
  const [insights, setInsights] = useState<AgriInsight[]>([]);
  const [loading, setLoading] = useState(true);
  const {
    activeFilters,
    toggleFilter,
    clearFilters,
    isOpen: filterOpen,
    setIsOpen: setFilterOpen,
    hasFilters,
  } = useFilters();
  const { alerts, toggleAlert, hasActiveAlerts } = useAlerts();
  const { bookmarks } = useBookmarks();
  const [alertsOpen, setAlertsOpen] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams();
    if (activeFilters.length > 0) {
      params.set("categories", activeFilters.join(","));
    }

    fetch(`/api/feed?${params.toString()}`)
      .then((res) => res.json())
      .then((data: AgriInsight[]) => {
        setInsights(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [activeFilters]);

  const filteredKey = useMemo(
    () => activeFilters.join(",") || "all",
    [activeFilters],
  );

  if (loading) {
    return (
      <div className="flex h-full items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#2E7D32] border-t-transparent dark:border-[#81C784] dark:border-t-transparent" />
          <p className="text-sm text-gray-500">Loading insights...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <FloatingActions
        onFilterClick={() => setFilterOpen(true)}
        onAlertsClick={() => setAlertsOpen(true)}
        hasFilters={hasFilters}
        hasActiveAlerts={hasActiveAlerts}
        bookmarkCount={bookmarks.length}
      />

      <div className="h-full px-3 pt-16 pb-4 sm:px-4">
        <SwipeFeed key={filteredKey} insights={insights} />
      </div>

      <FilterPanel
        isOpen={filterOpen}
        onClose={() => setFilterOpen(false)}
        activeFilters={activeFilters}
        onToggle={toggleFilter}
        onClear={clearFilters}
      />

      <AlertSubscribe
        isOpen={alertsOpen}
        onClose={() => setAlertsOpen(false)}
        alerts={alerts}
        onToggle={toggleAlert}
      />
    </>
  );
}
