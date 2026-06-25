"use client";

import Link from "next/link";
import { Bell, Bookmark, Filter, Sprout } from "lucide-react";
import { motion } from "framer-motion";
import { APP_NAME } from "@/lib/constants";
import { DarkModeToggle } from "./DarkModeToggle";

interface FloatingActionsProps {
  onFilterClick: () => void;
  onAlertsClick: () => void;
  hasFilters: boolean;
  hasActiveAlerts: boolean;
  bookmarkCount: number;
}

export function FloatingActions({
  onFilterClick,
  onAlertsClick,
  hasFilters,
  hasActiveAlerts,
  bookmarkCount,
}: FloatingActionsProps) {
  return (
    <>
      <header className="absolute top-0 right-0 left-0 z-20 flex items-center justify-between p-4">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#2E7D32] shadow-md">
            <Sprout className="h-5 w-5 text-white" />
          </div>
          <span className="text-lg font-bold text-gray-900 dark:text-white">
            {APP_NAME}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <DarkModeToggle />
          <Link href="/saved">
            <motion.div
              whileTap={{ scale: 0.9 }}
              className="relative flex h-11 w-11 items-center justify-center rounded-full bg-white/90 shadow-md backdrop-blur-sm dark:bg-gray-800/90"
            >
              <Bookmark className="h-5 w-5 text-gray-600 dark:text-gray-300" />
              {bookmarkCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#2E7D32] text-[10px] font-bold text-white dark:bg-[#81C784] dark:text-gray-900">
                  {bookmarkCount}
                </span>
              )}
            </motion.div>
          </Link>
        </div>
      </header>

      <div className="absolute right-4 bottom-8 z-20 flex flex-col gap-3">
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={onFilterClick}
          aria-label="Filter insights"
          className={`relative flex h-12 w-12 items-center justify-center rounded-full shadow-lg transition-colors ${
            hasFilters
              ? "bg-[#2E7D32] text-white dark:bg-[#81C784] dark:text-gray-900"
              : "bg-white/90 text-gray-700 backdrop-blur-sm dark:bg-gray-800/90 dark:text-gray-300"
          }`}
        >
          <Filter className="h-5 w-5" />
          {hasFilters && (
            <span className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-amber-400" />
          )}
        </motion.button>

        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={onAlertsClick}
          aria-label="Alert subscriptions"
          className={`relative flex h-12 w-12 items-center justify-center rounded-full shadow-lg transition-colors ${
            hasActiveAlerts
              ? "bg-[#2E7D32] text-white dark:bg-[#81C784] dark:text-gray-900"
              : "bg-white/90 text-gray-700 backdrop-blur-sm dark:bg-gray-800/90 dark:text-gray-300"
          }`}
        >
          <Bell className="h-5 w-5" />
          {hasActiveAlerts && (
            <span className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-amber-400" />
          )}
        </motion.button>
      </div>
    </>
  );
}
