import type { Category } from "./types";

export const APP_NAME = "AgriSwipe AI";

export const COLORS = {
  primary: "#2E7D32",
  secondary: "#81C784",
  background: "#F8F9FA",
  card: "#FFFFFF",
} as const;

export const CATEGORY_LABELS: Record<Category, string> = {
  weather: "Weather",
  markets: "Markets",
  crops: "Crops",
  technology: "Technology",
  exports: "Exports",
  policy: "Policy",
};

export const CATEGORY_COLORS: Record<Category, string> = {
  weather: "bg-sky-100 text-sky-800 dark:bg-sky-900/40 dark:text-sky-200",
  markets: "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-200",
  crops: "bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-200",
  technology: "bg-violet-100 text-violet-800 dark:bg-violet-900/40 dark:text-violet-200",
  exports: "bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-200",
  policy: "bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-200",
};

export const FILTER_CATEGORIES: Category[] = [
  "weather",
  "markets",
  "crops",
  "technology",
  "exports",
  "policy",
];

export const STORAGE_KEYS = {
  bookmarks: "agriswipe-bookmarks",
  alerts: "agriswipe-alerts",
  theme: "agriswipe-theme",
} as const;

export const SWIPE_THRESHOLD = 80;
