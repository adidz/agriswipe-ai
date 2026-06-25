"use client";

import { useCallback, useState } from "react";
import type { Category } from "@/lib/types";

export function useFilters() {
  const [activeFilters, setActiveFilters] = useState<Category[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  const toggleFilter = useCallback((category: Category) => {
    setActiveFilters((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category],
    );
  }, []);

  const clearFilters = useCallback(() => {
    setActiveFilters([]);
  }, []);

  return {
    activeFilters,
    toggleFilter,
    clearFilters,
    isOpen,
    setIsOpen,
    hasFilters: activeFilters.length > 0,
  };
}
