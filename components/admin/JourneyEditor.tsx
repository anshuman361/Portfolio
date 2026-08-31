"use client";

import React from "react";
import { usePortfolio } from "@/context/PortfolioContext";
import { JourneyStep } from "@/types/portfolio";
import { Plus, Trash2, ArrowUp, ArrowDown } from "lucide-react";

export default function JourneyEditor() {
  const { data, updateData } = usePortfolio();
  const { journey } = data;

  const addStep = () => {
    const nextNum = (journey.length + 1).toString();
    const newStep: JourneyStep = {
      id: `step-${Date.now()}`,
      num: nextNum,
      title: "New Milestone Title",
      subtitle: "Description or timeline details",
    };
    updateData((prev) => ({
      ...prev,
      journey: [...prev.journey, newStep],
    }));
  };

  const removeStep = (id: string) => {
    updateData((prev) => ({
      ...prev,
      journey: prev.journey.filter((s) => s.id !== id),
    }));
  };

  const updateStep = (id: string, field: keyof JourneyStep, value: string) => {
    updateData((prev) => ({
      ...prev,
      journey: prev.journey.map((s) => (s.id === id ? { ...s, [field]: value } : s)),
    }));
  };

  const moveStep = (index: number, direction: "up" | "down") => {
    const targetIdx = direction === "up" ? index - 1 : index + 1;
    if (targetIdx < 0 || targetIdx >= journey.length) return;

    updateData((prev) => {
      const copy = [...prev.journey];
      const temp = copy[index];
      copy[index] = copy[targetIdx];
      copy[targetIdx] = temp;
      return { ...prev, journey: copy };
    });
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="font-hand text-3xl font-bold text-[var(--ink)]">
            🗺️ Journey Milestones
          </h3>
          <p className="text-sm text-[var(--ink-soft)] font-medium">
            Customize the chronological milestones shown with the curved connecting curve.
          </p>
        </div>
        <button
          type="button"
          onClick={addStep}
          className="button-sketch button-sketch-primary px-4 py-2 text-sm font-bold flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Add Milestone
        </button>
      </div>

      <div className="space-y-4">
        {journey.map((step, idx) => (
          <div
            key={step.id || idx}
            className="border-[3px] border-[var(--ink)] bg-[var(--surface)] p-5 rounded-[18px] hard-shadow flex flex-col md:flex-row md:items-center gap-4"
          >
            {/* Number badge input */}
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={step.num}
                onChange={(e) => updateStep(step.id, "num", e.target.value)}
                className="w-16 h-16 text-center font-bold text-2xl border-[3px] border-[var(--ink)] rounded-[12px] bg-[var(--surface-sun)] shadow-[3px_3px_0px_0px_#2d2d2d]"
              />
            </div>

            {/* Title & Subtitle inputs */}
            <div className="flex-1 grid gap-3 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[var(--ink-soft)] mb-1">
                  Milestone Heading
                </label>
                <input
                  type="text"
                  value={step.title}
                  onChange={(e) => updateStep(step.id, "title", e.target.value)}
                  className="w-full px-3 py-2 text-sm border-2 border-[var(--ink)] rounded-[10px] bg-white font-bold"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[var(--ink-soft)] mb-1">
                  Subtitle / Subtext
                </label>
                <input
                  type="text"
                  value={step.subtitle}
                  onChange={(e) => updateStep(step.id, "subtitle", e.target.value)}
                  className="w-full px-3 py-2 text-sm border-2 border-[var(--ink)] rounded-[10px] bg-white"
                />
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex items-center gap-1.5 self-end md:self-center">
              <button
                type="button"
                disabled={idx === 0}
                onClick={() => moveStep(idx, "up")}
                className="p-1.5 border-2 border-[var(--ink)] rounded-[8px] bg-white disabled:opacity-30"
              >
                <ArrowUp className="w-4 h-4" />
              </button>
              <button
                type="button"
                disabled={idx === journey.length - 1}
                onClick={() => moveStep(idx, "down")}
                className="p-1.5 border-2 border-[var(--ink)] rounded-[8px] bg-white disabled:opacity-30"
              >
                <ArrowDown className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => removeStep(step.id)}
                className="p-1.5 border-2 border-[var(--ink)] rounded-[8px] bg-rose-100 text-rose-700 hover:bg-rose-200"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
