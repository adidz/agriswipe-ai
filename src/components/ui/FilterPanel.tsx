"use client";

import { X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import type { Category } from "@/lib/types";
import { CATEGORY_LABELS, FILTER_CATEGORIES } from "@/lib/constants";

interface FilterPanelProps {
  isOpen: boolean;
  onClose: () => void;
  activeFilters: Category[];
  onToggle: (category: Category) => void;
  onClear: () => void;
}

export function FilterPanel({
  isOpen,
  onClose,
  activeFilters,
  onToggle,
  onClear,
}: FilterPanelProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed right-0 bottom-0 left-0 z-50 rounded-t-3xl bg-white p-6 pb-10 shadow-2xl dark:bg-gray-900"
          >
            <div className="mb-6 flex items-center justify-between">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                Filter Insights
              </h3>
              <button
                onClick={onClose}
                className="rounded-full p-2 hover:bg-gray-100 dark:hover:bg-gray-800"
                aria-label="Close filters"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              {FILTER_CATEGORIES.map((category) => {
                const isActive = activeFilters.includes(category);
                return (
                  <button
                    key={category}
                    onClick={() => onToggle(category)}
                    className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-[#2E7D32] text-white dark:bg-[#81C784] dark:text-gray-900"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
                    }`}
                  >
                    {CATEGORY_LABELS[category]}
                  </button>
                );
              })}
            </div>

            {activeFilters.length > 0 && (
              <button
                onClick={onClear}
                className="mt-4 text-sm font-medium text-[#2E7D32] dark:text-[#81C784]"
              >
                Clear all filters
              </button>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
