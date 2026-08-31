"use client";

import React from "react";
import { usePortfolio } from "@/context/PortfolioContext";
import { Achievement } from "@/types/portfolio";
import { Plus, Trash2 } from "lucide-react";

export default function AchievementsEditor() {
  const { data, updateData } = usePortfolio();
  const { achievements } = data;

  const addAchievement = () => {
    const newAch: Achievement = {
      id: `ach-${Date.now()}`,
      title: "New Achievement / Recognition",
      category: "Hackathon / Competition",
      description: "Details regarding ranking, participants, and scope of achievement.",
      link: "https://example.com",
    };
    updateData((prev) => ({
      ...prev,
      achievements: [...prev.achievements, newAch],
    }));
  };

  const removeAchievement = (id: string) => {
    updateData((prev) => ({
      ...prev,
      achievements: prev.achievements.filter((a) => a.id !== id),
    }));
  };

  const updateAchievement = (id: string, field: keyof Achievement, value: string) => {
    updateData((prev) => ({
      ...prev,
      achievements: prev.achievements.map((a) => (a.id === id ? { ...a, [field]: value } : a)),
    }));
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="font-hand text-3xl font-bold text-[var(--ink)]">
            🏆 Achievements &amp; Honors
          </h3>
          <p className="text-sm text-[var(--ink-soft)] font-medium">
            Manage your competitive coding milestones, hackathon awards, and leadership roles.
          </p>
        </div>
        <button
          type="button"
          onClick={addAchievement}
          className="button-sketch button-sketch-primary px-4 py-2 text-sm font-bold flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Add Achievement
        </button>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {achievements.map((ach) => (
          <div
            key={ach.id}
            className="border-[3px] border-[var(--ink)] bg-[var(--surface)] p-5 rounded-[18px] hard-shadow space-y-3"
          >
            <div className="flex items-center justify-between gap-2">
              <input
                type="text"
                value={ach.category}
                onChange={(e) => updateAchievement(ach.id, "category", e.target.value)}
                placeholder="Category (e.g. Competitive Programming)"
                className="text-xs font-bold uppercase tracking-wider px-2 py-1 border-2 border-dashed border-[var(--ink)] rounded-[8px] bg-[var(--surface-sun)]"
              />
              <button
                type="button"
                onClick={() => removeAchievement(ach.id)}
                className="p-1 border border-[var(--ink)] rounded-[6px] bg-rose-100 text-rose-700 hover:bg-rose-200"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[var(--ink-soft)] mb-1">
                Title
              </label>
              <input
                type="text"
                value={ach.title}
                onChange={(e) => updateAchievement(ach.id, "title", e.target.value)}
                className="w-full px-3 py-1.5 text-sm border-2 border-[var(--ink)] rounded-[10px] bg-white font-bold"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[var(--ink-soft)] mb-1">
                Description
              </label>
              <textarea
                rows={2}
                value={ach.description}
                onChange={(e) => updateAchievement(ach.id, "description", e.target.value)}
                className="w-full px-3 py-1.5 text-xs md:text-sm border-2 border-[var(--ink)] rounded-[10px] bg-white"
              ></textarea>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[var(--ink-soft)] mb-1">
                Verification Link (Optional)
              </label>
              <input
                type="text"
                value={ach.link || ""}
                onChange={(e) => updateAchievement(ach.id, "link", e.target.value)}
                placeholder="https://..."
                className="w-full px-3 py-1.5 text-xs border-2 border-[var(--ink)] rounded-[10px] bg-white"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
