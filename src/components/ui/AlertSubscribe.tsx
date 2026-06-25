"use client";

import { Bell, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import type { AlertSubscription } from "@/lib/types";

interface AlertSubscribeProps {
  isOpen: boolean;
  onClose: () => void;
  alerts: AlertSubscription;
  onToggle: (key: keyof AlertSubscription) => void;
}

const ALERT_OPTIONS: {
  key: keyof AlertSubscription;
  label: string;
  description: string;
}[] = [
  {
    key: "priceAlerts",
    label: "Price Alerts",
    description: "Commodity price movements and market shifts",
  },
  {
    key: "weatherAlerts",
    label: "Weather Alerts",
    description: "Severe weather and crop impact warnings",
  },
  {
    key: "exportNews",
    label: "Export News",
    description: "International trade and export updates",
  },
];

export function AlertSubscribe({
  isOpen,
  onClose,
  alerts,
  onToggle,
}: AlertSubscribeProps) {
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
              <div className="flex items-center gap-2">
                <Bell className="h-5 w-5 text-[#2E7D32] dark:text-[#81C784]" />
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                  Push Alerts
                </h3>
              </div>
              <button
                onClick={onClose}
                className="rounded-full p-2 hover:bg-gray-100 dark:hover:bg-gray-800"
                aria-label="Close alerts"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="mb-4 text-sm text-gray-500 dark:text-gray-400">
              Subscribe to alerts stored locally on your device. Full push
              notifications available in Phase 2.
            </p>

            <div className="space-y-3">
              {ALERT_OPTIONS.map(({ key, label, description }) => {
                const isOn = alerts[key];
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => onToggle(key)}
                    className="flex w-full items-center justify-between rounded-2xl bg-[#F8F9FA] p-4 text-left dark:bg-gray-800/60"
                  >
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">
                        {label}
                      </p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        {description}
                      </p>
                    </div>
                    <div
                      className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${
                        isOn
                          ? "bg-[#2E7D32] dark:bg-[#81C784]"
                          : "bg-gray-300 dark:bg-gray-600"
                      }`}
                    >
                      <div
                        className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${
                          isOn ? "translate-x-5" : "translate-x-0.5"
                        }`}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
