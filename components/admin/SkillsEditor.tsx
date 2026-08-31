"use client";

import React, { useState } from "react";
import { usePortfolio } from "@/context/PortfolioContext";
import { SkillCategory } from "@/types/portfolio";
import { Plus, Trash2, X } from "lucide-react";

export default function SkillsEditor() {
  const { data, updateData } = usePortfolio();
  const { skills } = data;

  const [newSkillInput, setNewSkillInput] = useState<{ [catIndex: number]: string }>({});

  const addCategory = () => {
    const newCat: SkillCategory = {
      name: "New Skill Category",
      skills: ["Skill 1", "Skill 2"],
    };
    updateData((prev) => ({
      ...prev,
      skills: [...prev.skills, newCat],
    }));
  };

  const removeCategory = (index: number) => {
    if (confirm("Are you sure you want to delete this skill category?")) {
      updateData((prev) => ({
        ...prev,
        skills: prev.skills.filter((_, i) => i !== index),
      }));
    }
  };

  const updateCategoryName = (index: number, name: string) => {
    updateData((prev) => {
      const copy = [...prev.skills];
      copy[index] = { ...copy[index], name };
      return { ...prev, skills: copy };
    });
  };

  const addSkillToCategory = (catIndex: number) => {
    const skillText = newSkillInput[catIndex]?.trim();
    if (!skillText) return;

    updateData((prev) => {
      const copy = [...prev.skills];
      copy[catIndex] = {
        ...copy[catIndex],
        skills: [...copy[catIndex].skills, skillText],
      };
      return { ...prev, skills: copy };
    });

    setNewSkillInput({ ...newSkillInput, [catIndex]: "" });
  };

  const removeSkillFromCategory = (catIndex: number, skillIndex: number) => {
    updateData((prev) => {
      const copy = [...prev.skills];
      copy[catIndex] = {
        ...copy[catIndex],
        skills: copy[catIndex].skills.filter((_, sIdx) => sIdx !== skillIndex),
      };
      return { ...prev, skills: copy };
    });
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="font-hand text-3xl font-bold text-[var(--ink)]">
            💡 Skills &amp; Tech Stack
          </h3>
          <p className="text-sm text-[var(--ink-soft)] font-medium">
            Manage your categorized technical skills and frameworks.
          </p>
        </div>
        <button
          type="button"
          onClick={addCategory}
          className="button-sketch button-sketch-primary px-4 py-2 text-sm font-bold flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Add Category
        </button>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {skills.map((cat, catIdx) => (
          <div
            key={catIdx}
            className="border-[3px] border-[var(--ink)] bg-[var(--surface)] p-5 md:p-6 rounded-[18px] hard-shadow space-y-4 relative"
          >
            <div className="flex items-center justify-between gap-3">
              <input
                type="text"
                value={cat.name}
                onChange={(e) => updateCategoryName(catIdx, e.target.value)}
                className="font-hand text-2xl font-bold text-[var(--ink)] px-2 py-1 border-2 border-[var(--ink)] rounded-[10px] bg-[var(--paper-bg)] flex-1"
              />
              <button
                type="button"
                onClick={() => removeCategory(catIdx)}
                className="p-1.5 border-2 border-[var(--ink)] rounded-[8px] bg-rose-100 text-rose-700 hover:bg-rose-200 transition"
                title="Delete Category"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

            {/* Pill Tags */}
            <div className="flex flex-wrap gap-2 min-h-[50px] p-3 border-2 border-dashed border-[var(--ink)]/30 rounded-[12px] bg-[var(--paper-bg)]">
              {cat.skills.map((skill, sIdx) => (
                <span
                  key={sIdx}
                  className="inline-flex items-center gap-1.5 rounded-[12px] border-2 border-[var(--ink)] bg-[var(--paper-dark)] px-2.5 py-1 text-xs font-bold text-[var(--ink)]"
                >
                  {skill}
                  <button
                    type="button"
                    onClick={() => removeSkillFromCategory(catIdx, sIdx)}
                    className="hover:text-red-600 transition"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
              {cat.skills.length === 0 && (
                <p className="text-xs text-[var(--ink-soft)] italic">No skills added yet.</p>
              )}
            </div>

            {/* Add skill input */}
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={newSkillInput[catIdx] || ""}
                onChange={(e) =>
                  setNewSkillInput({ ...newSkillInput, [catIdx]: e.target.value })
                }
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addSkillToCategory(catIdx);
                  }
                }}
                placeholder="Type skill & press enter (e.g. Next.js)..."
                className="flex-1 px-3 py-1.5 text-xs md:text-sm border-2 border-[var(--ink)] rounded-[10px] bg-white"
              />
              <button
                type="button"
                onClick={() => addSkillToCategory(catIdx)}
                className="button-sketch button-sketch-secondary px-3 py-1.5 text-xs font-bold"
              >
                Add
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
