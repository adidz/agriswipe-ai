"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useTransform,
  animate,
  PanInfo,
} from "framer-motion";
import type { AgriInsight } from "@/lib/types";
import { SWIPE_THRESHOLD } from "@/lib/constants";
import { InsightCard } from "./InsightCard";
import { useBookmarks } from "@/hooks/useBookmarks";

interface SwipeFeedProps {
  insights: AgriInsight[];
}

export function SwipeFeed({ insights }: SwipeFeedProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const { isBookmarked, toggleBookmark } = useBookmarks();
  const containerRef = useRef<HTMLDivElement>(null);
  const y = useMotionValue(0);
  const opacity = useTransform(y, [-200, 0, 200], [0.5, 1, 0.5]);

  const goTo = useCallback(
    (index: number, dir: number) => {
      if (index < 0 || index >= insights.length) return;
      setDirection(dir);
      setCurrentIndex(index);
    },
    [insights.length],
  );

  const handleDragEnd = useCallback(
    (_: unknown, info: PanInfo) => {
      const { offset, velocity } = info;

      if (offset.y < -SWIPE_THRESHOLD || velocity.y < -500) {
        goTo(currentIndex + 1, 1);
      } else if (offset.y > SWIPE_THRESHOLD || velocity.y > 500) {
        goTo(currentIndex - 1, -1);
      }

      animate(y, 0, { type: "spring", stiffness: 300, damping: 30 });
    },
    [currentIndex, goTo, y],
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowUp" || e.key === "k") goTo(currentIndex + 1, 1);
      if (e.key === "ArrowDown" || e.key === "j") goTo(currentIndex - 1, -1);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentIndex, goTo]);

  useEffect(() => {
    let touchStartY = 0;
    const el = containerRef.current;
    if (!el) return;

    const onTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0].clientY;
    };

    const onTouchEnd = (e: TouchEvent) => {
      const delta = touchStartY - e.changedTouches[0].clientY;
      if (Math.abs(delta) < SWIPE_THRESHOLD) return;
      if (delta > 0) goTo(currentIndex + 1, 1);
      else goTo(currentIndex - 1, -1);
    };

    el.addEventListener("touchstart", onTouchStart, { passive: true });
    el.addEventListener("touchend", onTouchEnd, { passive: true });
    return () => {
      el.removeEventListener("touchstart", onTouchStart);
      el.removeEventListener("touchend", onTouchEnd);
    };
  }, [currentIndex, goTo]);

  if (insights.length === 0) {
    return (
      <div className="flex h-full items-center justify-center p-8 text-center">
        <div>
          <p className="text-lg font-semibold text-gray-700 dark:text-gray-300">
            No insights match your filters
          </p>
          <p className="mt-2 text-sm text-gray-500">
            Try adjusting your category filters
          </p>
        </div>
      </div>
    );
  }

  const current = insights[currentIndex];

  return (
    <div ref={containerRef} className="relative h-full w-full overflow-hidden">
      <motion.div
        key={current.id}
        style={{ y, opacity }}
        drag="y"
        dragConstraints={{ top: 0, bottom: 0 }}
        dragElastic={0.2}
        onDragEnd={handleDragEnd}
        initial={{ y: direction * 300, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: direction * -300, opacity: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className="h-full w-full cursor-grab active:cursor-grabbing"
      >
        <InsightCard
          insight={current}
          isBookmarked={isBookmarked(current.id)}
          onToggleBookmark={() => toggleBookmark(current.id)}
          showSwipeHint={currentIndex < insights.length - 1}
        />
      </motion.div>

      <div className="absolute bottom-24 left-1/2 -translate-x-1/2 rounded-full bg-black/40 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
        {currentIndex + 1} / {insights.length}
      </div>
    </div>
  );
}
