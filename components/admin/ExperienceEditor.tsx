"use client";

import React, { useState } from "react";
import { usePortfolio } from "@/context/PortfolioContext";
import { Experience } from "@/types/portfolio";
import { Plus, Trash2 } from "lucide-react";

export default function ExperienceEditor() {
  const { data, updateData } = usePortfolio();
  const { experience } = data;

  const addExperience = () => {
    const newExp: Experience = {
      id: `exp-${Date.now()}`,
      role: "Software Developer Intern",
      company: "Company Name",
      period: "Month Year – Month Year",
      location: "Location / Remote",
      points: [
        "Architected and deployed backend REST APIs with JWT authentication.",
        "Integrated payment workflows and optimized DB query latency.",
      ],
      techStack: ["React", "Node.js", "MongoDB"],
    };
    updateData((prev) => ({
      ...prev,
      experience: [...prev.experience, newExp],
    }));
  };

  const removeExperience = (id: string) => {
    if (confirm("Delete this experience entry?")) {
      updateData((prev) => ({
        ...prev,
        experience: prev.experience.filter((e) => e.id !== id),
      }));
    }
  };

  const updateExperienceField = (id: string, field: keyof Experience, value: any) => {
    updateData((prev) => ({
      ...prev,
      experience: prev.experience.map((e) => (e.id === id ? { ...e, [field]: value } : e)),
    }));
  };

  const handlePointChange = (expId: string, pointIdx: number, value: string) => {
    updateData((prev) => ({
      ...prev,
      experience: prev.experience.map((e) => {
        if (e.id !== expId) return e;
        const newPts = [...e.points];
        newPts[pointIdx] = value;
        return { ...e, points: newPts };
      }),
    }));
  };

  const addPoint = (expId: string) => {
    updateData((prev) => ({
      ...prev,
      experience: prev.experience.map((e) => {
        if (e.id !== expId) return e;
        return { ...e, points: [...e.points, "New achievement or responsibility bullet point"] };
      }),
    }));
  };

  const removePoint = (expId: string, pointIdx: number) => {
    updateData((prev) => ({
      ...prev,
      experience: prev.experience.map((e) => {
        if (e.id !== expId) return e;
        return { ...e, points: e.points.filter((_, i) => i !== pointIdx) };
      }),
    }));
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="font-hand text-3xl font-bold text-[var(--ink)]">
            💼 Work Experience &amp; Internships
          </h3>
          <p className="text-sm text-[var(--ink-soft)] font-medium">
            Manage your past roles, internships, and engineering impact points.
          </p>
        </div>
        <button
          type="button"
          onClick={addExperience}
          className="button-sketch button-sketch-primary px-4 py-2 text-sm font-bold flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Add Experience
        </button>
      </div>

      <div className="space-y-6">
        {experience.map((exp) => (
          <div
            key={exp.id}
            className="border-[3px] border-[var(--ink)] bg-[var(--surface)] p-5 md:p-6 rounded-[18px] hard-shadow space-y-4"
          >
            <div className="flex items-center justify-between gap-3 border-b-2 border-dashed border-[var(--ink)]/30 pb-3">
              <span className="font-hand text-2xl font-bold text-[var(--accent-ink)]">
                {exp.company || "New Company"}
              </span>
              <button
                type="button"
                onClick={() => removeExperience(exp.id)}
                className="p-1.5 border-2 border-[var(--ink)] rounded-[8px] bg-rose-100 text-rose-700 hover:bg-rose-200"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[var(--ink-soft)] mb-1">
                  Job / Intern Role
                </label>
                <input
                  type="text"
                  value={exp.role}
                  onChange={(e) => updateExperienceField(exp.id, "role", e.target.value)}
                  className="w-full px-3 py-2 text-sm border-2 border-[var(--ink)] rounded-[10px] bg-white font-bold"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[var(--ink-soft)] mb-1">
                  Company Name
                </label>
                <input
                  type="text"
                  value={exp.company}
                  onChange={(e) => updateExperienceField(exp.id, "company", e.target.value)}
                  className="w-full px-3 py-2 text-sm border-2 border-[var(--ink)] rounded-[10px] bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[var(--ink-soft)] mb-1">
                  Tenure / Period
                </label>
                <input
                  type="text"
                  value={exp.period}
                  onChange={(e) => updateExperienceField(exp.id, "period", e.target.value)}
                  className="w-full px-3 py-2 text-sm border-2 border-[var(--ink)] rounded-[10px] bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[var(--ink-soft)] mb-1">
                  Location (e.g. Remote)
                </label>
                <input
                  type="text"
                  value={exp.location}
                  onChange={(e) => updateExperienceField(exp.id, "location", e.target.value)}
                  className="w-full px-3 py-2 text-sm border-2 border-[var(--ink)] rounded-[10px] bg-white"
                />
              </div>
            </div>

            {/* Bullet points */}
            <div className="space-y-2 pt-2 border-t border-dashed border-[var(--ink)]/30">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold uppercase tracking-wider text-[var(--ink-soft)]">
                  Accomplishments &amp; Bullet Points
                </label>
                <button
                  type="button"
                  onClick={() => addPoint(exp.id)}
                  className="button-sketch button-sketch-secondary px-2 py-0.5 text-xs font-bold flex items-center gap-1"
                >
                  <Plus className="w-3 h-3" />
                  Add Point
                </button>
              </div>

              <div className="space-y-2">
                {exp.points.map((pt, pIdx) => (
                  <div key={pIdx} className="flex items-center gap-2">
                    <input
                      type="text"
                      value={pt}
                      onChange={(e) => handlePointChange(exp.id, pIdx, e.target.value)}
                      className="flex-1 px-3 py-1.5 text-xs md:text-sm border-2 border-[var(--ink)] rounded-[8px] bg-white"
                    />
                    <button
                      type="button"
                      onClick={() => removePoint(exp.id, pIdx)}
                      className="p-1.5 border border-[var(--ink)] rounded-[8px] bg-rose-100 text-rose-700 hover:bg-rose-200"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Tech Stack */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[var(--ink-soft)] mb-1">
                Tech Stack (Comma separated)
              </label>
              <input
                type="text"
                value={(exp.techStack || []).join(", ")}
                onChange={(e) => {
                  const arr = e.target.value.split(",").map((s) => s.trim()).filter(Boolean);
                  updateExperienceField(exp.id, "techStack", arr);
                }}
                className="w-full px-3 py-1.5 text-xs md:text-sm border-2 border-[var(--ink)] rounded-[10px] bg-white"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
