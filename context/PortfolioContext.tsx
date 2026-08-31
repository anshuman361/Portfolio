"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { PortfolioData } from "@/types/portfolio";
import { defaultPortfolioData } from "@/data/defaultPortfolio";

interface PortfolioContextType {
  data: PortfolioData;
  updateData: (updater: (prev: PortfolioData) => PortfolioData) => void;
  setDataDirectly: (newData: PortfolioData) => void;
  saveData: () => Promise<boolean>;
  resetToDefaults: () => Promise<void>;
  exportData: () => void;
  importData: (jsonString: string) => boolean;
  isSaving: boolean;
  isLoading: boolean;
  notification: { type: "success" | "error" | "info"; message: string } | null;
  clearNotification: () => void;
}

const PortfolioContext = createContext<PortfolioContextType | undefined>(undefined);

const LOCAL_STORAGE_KEY = "anshuman_portfolio_data_v1";

export function PortfolioProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<PortfolioData>(defaultPortfolioData);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [notification, setNotification] = useState<{ type: "success" | "error" | "info"; message: string } | null>(null);

  // Load from API / LocalStorage on mount
  useEffect(() => {
    async function loadPortfolio() {
      try {
        const res = await fetch("/api/portfolio");
        if (res.ok) {
          const json = await res.json();
          if (json.success && json.data) {
            setData(json.data);
            setIsLoading(false);
            return;
          }
        }
      } catch (err) {
        console.warn("Could not load from API, trying localStorage...", err);
      }

      // LocalStorage fallback
      try {
        const local = localStorage.getItem(LOCAL_STORAGE_KEY);
        if (local) {
          setData(JSON.parse(local));
        }
      } catch (err) {
        console.error("Failed to read from localStorage", err);
      } finally {
        setIsLoading(false);
      }
    }

    loadPortfolio();
  }, []);

  const showNotification = (type: "success" | "error" | "info", message: string) => {
    setNotification({ type, message });
    setTimeout(() => {
      setNotification((curr) => (curr?.message === message ? null : curr));
    }, 4000);
  };

  const updateData = (updater: (prev: PortfolioData) => PortfolioData) => {
    setData((prev) => {
      const next = updater(prev);
      try {
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(next));
      } catch (e) {
        console.error("Local storage error:", e);
      }
      return next;
    });
  };

  const setDataDirectly = (newData: PortfolioData) => {
    setData(newData);
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(newData));
    } catch (e) {
      console.error("Local storage error:", e);
    }
  };

  const saveData = async (): Promise<boolean> => {
    setIsSaving(true);
    try {
      // Save locally
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(data));

      // Save via API
      const res = await fetch("/api/portfolio", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        showNotification("success", "🎉 Portfolio updated and saved successfully!");
        setIsSaving(false);
        return true;
      } else {
        showNotification("error", "Saved locally, but could not update server file.");
        setIsSaving(false);
        return false;
      }
    } catch (err) {
      console.error("Save error:", err);
      showNotification("info", "Changes saved to local browser storage!");
      setIsSaving(false);
      return true;
    }
  };

  const resetToDefaults = async () => {
    setData(defaultPortfolioData);
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(defaultPortfolioData));
      await fetch("/api/portfolio", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(defaultPortfolioData),
      });
      showNotification("success", "↺ Reset to Anshuman's default resume details!");
    } catch (err) {
      showNotification("info", "Reset applied locally!");
    }
  };

  const exportData = () => {
    try {
      const jsonString = JSON.stringify(data, null, 2);
      const blob = new Blob([jsonString], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `anshuman-portfolio-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showNotification("success", "📥 Portfolio JSON exported successfully!");
    } catch (err) {
      showNotification("error", "Failed to export JSON.");
    }
  };

  const importData = (jsonString: string): boolean => {
    try {
      const parsed = JSON.parse(jsonString);
      if (parsed.personal && parsed.skills && parsed.projects) {
        setDataDirectly(parsed);
        showNotification("success", "📤 Portfolio configuration imported successfully!");
        return true;
      } else {
        showNotification("error", "Invalid portfolio JSON format.");
        return false;
      }
    } catch (err) {
      showNotification("error", "Failed to parse JSON file.");
      return false;
    }
  };

  return (
    <PortfolioContext.Provider
      value={{
        data,
        updateData,
        setDataDirectly,
        saveData,
        resetToDefaults,
        exportData,
        importData,
        isSaving,
        isLoading,
        notification,
        clearNotification: () => setNotification(null),
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const context = useContext(PortfolioContext);
  if (!context) {
    throw new Error("usePortfolio must be used within a PortfolioProvider");
  }
  return context;
}
