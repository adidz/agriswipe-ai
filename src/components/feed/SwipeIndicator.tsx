"use client";

import { ChevronUp } from "lucide-react";
import { motion } from "framer-motion";

export function SwipeIndicator() {
  return (
    <motion.div
      className="flex flex-col items-center gap-1 text-gray-400 dark:text-gray-500"
      animate={{ y: [0, -8, 0] }}
      transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
    >
      <ChevronUp className="h-5 w-5" />
      <span className="text-xs font-medium tracking-wider uppercase">
        Swipe Up
      </span>
    </motion.div>
  );
}
