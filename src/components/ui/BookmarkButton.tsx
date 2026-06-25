"use client";

import { Bookmark } from "lucide-react";
import { motion } from "framer-motion";

interface BookmarkButtonProps {
  isBookmarked: boolean;
  onToggle: () => void;
}

export function BookmarkButton({ isBookmarked, onToggle }: BookmarkButtonProps) {
  return (
    <motion.button
      whileTap={{ scale: 0.9 }}
      onClick={(e) => {
        e.stopPropagation();
        onToggle();
      }}
      aria-label={isBookmarked ? "Remove bookmark" : "Save insight"}
      className="flex h-11 w-11 items-center justify-center rounded-full bg-white/90 shadow-md backdrop-blur-sm transition-colors hover:bg-white dark:bg-gray-800/90 dark:hover:bg-gray-800"
    >
      <Bookmark
        className={`h-5 w-5 transition-colors ${
          isBookmarked
            ? "fill-[#2E7D32] text-[#2E7D32] dark:fill-[#81C784] dark:text-[#81C784]"
            : "text-gray-600 dark:text-gray-300"
        }`}
      />
    </motion.button>
  );
}
