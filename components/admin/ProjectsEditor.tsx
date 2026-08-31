"use client";

import React, { useState } from "react";
import { usePortfolio } from "@/context/PortfolioContext";
import { Project } from "@/types/portfolio";
import { Plus, Trash2, ArrowUp, ArrowDown, ExternalLink, Code2 } from "lucide-react";

export default function ProjectsEditor() {
  const { data, updateData } = usePortfolio();
  const { projects } = data;

  const [expandedId, setExpandedId] = useState<string | null>(projects[0]?.id || null);

  const addProject = () => {
    const newId = `project-${Date.now()}`;
    const newProj: Project = {
      id: newId,
      badge: "Case Study",
      title: "New Full-Stack / AI Project",
      tagline: "A high-performance SaaS system solving critical business problems.",
      problem: "Describe the core challenge and why existing solutions were inadequate.",
      solution: "Describe your architectural choices, engineering pipeline, and key frameworks.",
      impact: "Measurable metrics, latency improvements, user adoption, or business results.",
      metrics: [
        "100% test coverage and optimized API endpoints",
        "Sub-100ms response time with caching layer",
      ],
      techStack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL"],
      liveUrl: "https://example.com",
      codeUrl: "https://github.com",
    };

    updateData((prev) => ({
      ...prev,
      projects: [...prev.projects, newProj],
    }));
    setExpandedId(newId);
  };

  const removeProject = (id: string) => {
    if (confirm("Are you sure you want to delete this project?")) {
      updateData((prev) => ({
        ...prev,
        projects: prev.projects.filter((p) => p.id !== id),
      }));
    }
  };

  const moveProject = (index: number, direction: "up" | "down") => {
    const targetIdx = direction === "up" ? index - 1 : index + 1;
    if (targetIdx < 0 || targetIdx >= projects.length) return;

    updateData((prev) => {
      const copy = [...prev.projects];
      const temp = copy[index];
      copy[index] = copy[targetIdx];
      copy[targetIdx] = temp;
      return { ...prev, projects: copy };
    });
  };

  const updateProjectField = (id: string, field: keyof Project, value: any) => {
    updateData((prev) => ({
      ...prev,
      projects: prev.projects.map((p) => (p.id === id ? { ...p, [field]: value } : p)),
    }));
  };

  const handleTechStackChange = (id: string, value: string) => {
    const arr = value.split(",").map((s) => s.trim()).filter(Boolean);
    updateProjectField(id, "techStack", arr);
  };

  const handleMetricChange = (projId: string, metricIdx: number, value: string) => {
    updateData((prev) => ({
      ...prev,
      projects: prev.projects.map((p) => {
        if (p.id !== projId) return p;
        const newMetrics = [...p.metrics];
        newMetrics[metricIdx] = value;
        return { ...p, metrics: newMetrics };
      }),
    }));
  };

  const addMetric = (projId: string) => {
    updateData((prev) => ({
      ...prev,
      projects: prev.projects.map((p) => {
        if (p.id !== projId) return p;
        return { ...p, metrics: [...p.metrics, "New measurable impact metric"] };
      }),
    }));
  };

  const removeMetric = (projId: string, metricIdx: number) => {
    updateData((prev) => ({
      ...prev,
      projects: prev.projects.map((p) => {
        if (p.id !== projId) return p;
        return { ...p, metrics: p.metrics.filter((_, i) => i !== metricIdx) };
      }),
    }));
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="font-hand text-3xl font-bold text-[var(--ink)]">
            🚀 Projects &amp; Case Studies
          </h3>
          <p className="text-sm text-[var(--ink-soft)] font-medium">
            Manage your Featured Build and Case Studies with Problem-Solution-Impact architecture.
          </p>
        </div>
        <button
          type="button"
          onClick={addProject}
          className="button-sketch button-sketch-primary px-4 py-2 text-sm font-bold flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Add Project
        </button>
      </div>

      <div className="space-y-5">
        {projects.map((proj, idx) => {
          const isExpanded = expandedId === proj.id;
          const isFirst = idx === 0;

          return (
            <div
              key={proj.id}
              className={`border-[3px] border-[var(--ink)] rounded-[18px] hard-shadow transition-all ${
                isFirst ? "bg-[var(--surface-sun)]" : "bg-[var(--surface)]"
              }`}
            >
              {/* Header Bar */}
              <div className="p-4 md:p-5 flex flex-wrap items-center justify-between gap-3 border-b-2 border-dashed border-[var(--ink)]/30">
                <div
                  className="flex items-center gap-3 cursor-pointer flex-1"
                  onClick={() => setExpandedId(isExpanded ? null : proj.id)}
                >
                  <span className="wobbly-sm border-2 border-[var(--ink)] bg-white px-2.5 py-0.5 text-xs font-bold">
                    #{idx + 1} {isFirst ? "(Featured)" : ""}
                  </span>
                  <span className="font-bold text-lg text-[var(--ink)]">
                    {proj.title || "Untitled Project"}
                  </span>
                  <span className="text-xs text-[var(--ink-soft)] font-semibold hidden sm:inline">
                    [{proj.badge}]
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => moveProject(idx, "up")}
                    className="p-1.5 border-2 border-[var(--ink)] rounded-[8px] bg-white text-[var(--ink)] disabled:opacity-30"
                    title="Move up"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === projects.length - 1}
                    onClick={() => moveProject(idx, "down")}
                    className="p-1.5 border-2 border-[var(--ink)] rounded-[8px] bg-white text-[var(--ink)] disabled:opacity-30"
                    title="Move down"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setExpandedId(isExpanded ? null : proj.id)}
                    className="button-sketch button-sketch-secondary px-3 py-1 text-xs font-bold"
                  >
                    {isExpanded ? "Collapse" : "Edit"}
                  </button>
                  <button
                    type="button"
                    onClick={() => removeProject(proj.id)}
                    className="p-1.5 border-2 border-[var(--ink)] rounded-[8px] bg-rose-100 text-rose-700 hover:bg-rose-200"
                    title="Delete project"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Form Body */}
              {isExpanded && (
                <div className="p-5 md:p-6 space-y-5">
                  <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[var(--ink-soft)] mb-1">
                        Project Title
                      </label>
                      <input
                        type="text"
                        value={proj.title}
                        onChange={(e) => updateProjectField(proj.id, "title", e.target.value)}
                        className="w-full px-3 py-2 text-sm border-2 border-[var(--ink)] rounded-[10px] bg-white font-bold"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[var(--ink-soft)] mb-1">
                        Badge Label (e.g. Featured Build, Case Study)
                      </label>
                      <input
                        type="text"
                        value={proj.badge}
                        onChange={(e) => updateProjectField(proj.id, "badge", e.target.value)}
                        className="w-full px-3 py-2 text-sm border-2 border-[var(--ink)] rounded-[10px] bg-white"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[var(--ink-soft)] mb-1">
                        Live Demo URL
                      </label>
                      <input
                        type="text"
                        value={proj.liveUrl || ""}
                        onChange={(e) => updateProjectField(proj.id, "liveUrl", e.target.value)}
                        placeholder="https://..."
                        className="w-full px-3 py-2 text-sm border-2 border-[var(--ink)] rounded-[10px] bg-white"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[var(--ink-soft)] mb-1">
                        GitHub / Code URL
                      </label>
                      <input
                        type="text"
                        value={proj.codeUrl || ""}
                        onChange={(e) => updateProjectField(proj.id, "codeUrl", e.target.value)}
                        placeholder="https://github.com/..."
                        className="w-full px-3 py-2 text-sm border-2 border-[var(--ink)] rounded-[10px] bg-white"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold uppercase tracking-wider text-[var(--ink-soft)] mb-1">
                        Tech Stack (Comma-separated)
                      </label>
                      <input
                        type="text"
                        value={proj.techStack.join(", ")}
                        onChange={(e) => handleTechStackChange(proj.id, e.target.value)}
                        placeholder="React, Next.js, Node.js, Python, ChromaDB"
                        className="w-full px-3 py-2 text-sm border-2 border-[var(--ink)] rounded-[10px] bg-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[var(--ink-soft)] mb-1">
                      Short Tagline / Summary
                    </label>
                    <input
                      type="text"
                      value={proj.tagline}
                      onChange={(e) => updateProjectField(proj.id, "tagline", e.target.value)}
                      className="w-full px-3 py-2 text-sm border-2 border-[var(--ink)] rounded-[10px] bg-white"
                    />
                  </div>

                  {/* 3 Pillars: Problem, Solution, Impact */}
                  <div className="grid gap-4 md:grid-cols-3">
                    <div className="p-3.5 border-2 border-[var(--ink)] rounded-[12px] bg-white">
                      <label className="block text-xs font-bold uppercase tracking-wider text-[var(--ink)] mb-1">
                        Problem
                      </label>
                      <textarea
                        rows={3}
                        value={proj.problem}
                        onChange={(e) => updateProjectField(proj.id, "problem", e.target.value)}
                        className="w-full px-2 py-1.5 text-xs border border-[var(--ink)] rounded-[8px]"
                      ></textarea>
                    </div>

                    <div className="p-3.5 border-2 border-[var(--ink)] rounded-[12px] bg-white">
                      <label className="block text-xs font-bold uppercase tracking-wider text-[var(--ink)] mb-1">
                        Solution
                      </label>
                      <textarea
                        rows={3}
                        value={proj.solution}
                        onChange={(e) => updateProjectField(proj.id, "solution", e.target.value)}
                        className="w-full px-2 py-1.5 text-xs border border-[var(--ink)] rounded-[8px]"
                      ></textarea>
                    </div>

                    <div className="p-3.5 border-2 border-[var(--ink)] rounded-[12px] bg-white">
                      <label className="block text-xs font-bold uppercase tracking-wider text-[var(--ink)] mb-1">
                        Impact
                      </label>
                      <textarea
                        rows={3}
                        value={proj.impact}
                        onChange={(e) => updateProjectField(proj.id, "impact", e.target.value)}
                        className="w-full px-2 py-1.5 text-xs border border-[var(--ink)] rounded-[8px]"
                      ></textarea>
                    </div>
                  </div>

                  {/* Metrics List */}
                  <div className="space-y-2 pt-2 border-t border-dashed border-[var(--ink)]/40">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-bold uppercase tracking-wider text-[var(--ink-soft)]">
                        Key Metrics / Bullet Points
                      </label>
                      <button
                        type="button"
                        onClick={() => addMetric(proj.id)}
                        className="button-sketch button-sketch-secondary px-2 py-0.5 text-xs font-bold flex items-center gap-1"
                      >
                        <Plus className="w-3 h-3" />
                        Add Metric
                      </button>
                    </div>

                    <div className="space-y-2">
                      {proj.metrics.map((metric, mIdx) => (
                        <div key={mIdx} className="flex items-center gap-2">
                          <input
                            type="text"
                            value={metric}
                            onChange={(e) => handleMetricChange(proj.id, mIdx, e.target.value)}
                            className="flex-1 px-3 py-1.5 text-xs md:text-sm border-2 border-[var(--ink)] rounded-[8px] bg-white"
                          />
                          <button
                            type="button"
                            onClick={() => removeMetric(proj.id, mIdx)}
                            className="p-1.5 border border-[var(--ink)] rounded-[8px] bg-rose-100 text-rose-700 hover:bg-rose-200"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
