"use client";

import React from "react";
import { usePortfolio } from "@/context/PortfolioContext";
import { CheckCircle2, AlertCircle, Info, X } from "lucide-react";

export default function NotificationToast() {
  const { notification, clearNotification } = usePortfolio();

  if (!notification) return null;

  const isSuccess = notification.type === "success";
  const isError = notification.type === "error";

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-in fade-in slide-in-from-bottom-5 duration-300">
      <div
        className={`wobbly-md border-[3px] border-[var(--ink)] px-5 py-3.5 hard-shadow flex items-center gap-3 ${
          isSuccess
            ? "bg-emerald-100 text-emerald-950"
            : isError
            ? "bg-rose-100 text-rose-950"
            : "bg-[var(--surface-sun)] text-[var(--ink)]"
        }`}
      >
        {isSuccess && <CheckCircle2 className="w-5 h-5 text-emerald-700 flex-shrink-0" />}
        {isError && <AlertCircle className="w-5 h-5 text-rose-700 flex-shrink-0" />}
        {!isSuccess && !isError && <Info className="w-5 h-5 text-amber-700 flex-shrink-0" />}

        <p className="text-sm font-bold">{notification.message}</p>

        <button
          onClick={clearNotification}
          className="ml-2 text-[var(--ink-soft)] hover:text-[var(--ink)] transition p-1"
          aria-label="Close notification"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
