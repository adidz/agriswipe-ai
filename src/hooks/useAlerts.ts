"use client";

import { useCallback } from "react";
import type { AlertSubscription } from "@/lib/types";
import { STORAGE_KEYS } from "@/lib/constants";
import { useLocalStorage } from "./useLocalStorage";

const DEFAULT_ALERTS: AlertSubscription = {
  priceAlerts: false,
  weatherAlerts: false,
  exportNews: false,
};

export function useAlerts() {
  const [alerts, setAlerts, isLoaded] = useLocalStorage<AlertSubscription>(
    STORAGE_KEYS.alerts,
    DEFAULT_ALERTS,
  );

  const toggleAlert = useCallback(
    (key: keyof AlertSubscription) => {
      setAlerts((prev) => ({ ...prev, [key]: !prev[key] }));
    },
    [setAlerts],
  );

  const hasActiveAlerts = Object.values(alerts).some(Boolean);

  return { alerts, toggleAlert, hasActiveAlerts, isLoaded };
}
