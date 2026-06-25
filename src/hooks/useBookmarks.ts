"use client";

import { useCallback } from "react";
import { STORAGE_KEYS } from "@/lib/constants";
import { useLocalStorage } from "./useLocalStorage";

export function useBookmarks() {
  const [bookmarks, setBookmarks, isLoaded] = useLocalStorage<string[]>(
    STORAGE_KEYS.bookmarks,
    [],
  );

  const toggleBookmark = useCallback(
    (id: string) => {
      setBookmarks((prev) =>
        prev.includes(id) ? prev.filter((b) => b !== id) : [...prev, id],
      );
    },
    [setBookmarks],
  );

  const isBookmarked = useCallback(
    (id: string) => bookmarks.includes(id),
    [bookmarks],
  );

  return { bookmarks, toggleBookmark, isBookmarked, isLoaded };
}
