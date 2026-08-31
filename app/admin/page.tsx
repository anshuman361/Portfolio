"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import { usePortfolio } from "@/context/PortfolioContext";
import ProfileEditor from "@/components/admin/ProfileEditor";
import ProjectsEditor from "@/components/admin/ProjectsEditor";
import SkillsEditor from "@/components/admin/SkillsEditor";
import JourneyEditor from "@/components/admin/JourneyEditor";
import ExperienceEditor from "@/components/admin/ExperienceEditor";
import AchievementsEditor from "@/components/admin/AchievementsEditor";
import ServicesEditor from "@/components/admin/ServicesEditor";
import {
  Save,
  Download,
  Upload,
  RotateCcw,
  ArrowLeft,
  Eye,
  CheckCircle2,
  Code,
  User,
  FolderGit2,
  Cpu,
  Milestone,
  Briefcase,
  Trophy,
  Sparkles,
  ShieldAlert,
} from "lucide-react";

type AdminTab =
  | "profile"
  | "projects"
  | "skills"
  | "journey"
  | "experience"
  | "achievements"
  | "services"
  | "json";

export default function AdminPage() {
  const {
    data,
    saveData,
    resetToDefaults,
    exportData,
    importData,
    setDataDirectly,
    isSaving,
  } = usePortfolio();

  const [activeTab, setActiveTab] = useState<AdminTab>("profile");
  const [rawJson, setRawJson] = useState("");
  const [jsonError, setJsonError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Sync raw JSON when switching to JSON tab
  const handleTabChange = (tab: AdminTab) => {
    if (tab === "json") {
      setRawJson(JSON.stringify(data, null, 2));
      setJsonError(null);
    }
    setActiveTab(tab);
  };

  const handleApplyRawJson = () => {
    try {
      const parsed = JSON.parse(rawJson);
      setDataDirectly(parsed);
      setJsonError(null);
      alert("Raw JSON applied to active state!");
    } catch (e: any) {
      setJsonError(e.message || "Invalid JSON format");
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      if (content) {
        importData(content);
      }
    };
    reader.readAsText(file);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const tabs: { id: AdminTab; label: string; icon: any }[] = [
    { id: "profile", label: "Profile & Hero", icon: User },
    { id: "projects", label: "Projects", icon: FolderGit2 },
    { id: "skills", label: "Skills", icon: Cpu },
    { id: "journey", label: "Journey", icon: Milestone },
    { id: "experience", label: "Experience", icon: Briefcase },
    { id: "achievements", label: "Achievements", icon: Trophy },
    { id: "services", label: "Services & Proof", icon: Sparkles },
    { id: "json", label: "Raw JSON", icon: Code },
  ];

  return (
    <div className="min-h-screen bg-[var(--paper-bg)] text-[var(--ink)] pb-20">
      {/* Top Admin Sticky Navigation Bar */}
      <header className="sticky top-0 z-40 bg-[var(--surface)]/95 backdrop-blur-md border-b-[3px] border-[var(--ink)] px-4 py-3 shadow-md">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="button-sketch button-sketch-secondary p-2 text-xs font-bold flex items-center gap-1.5"
              title="Return to Portfolio Homepage"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Live Site</span>
            </Link>
            <div>
              <h1 className="font-hand text-2xl md:text-3xl font-bold leading-none text-[var(--ink)] flex items-center gap-2">
                Portfolio CMS Admin
                <span className="text-xs font-sans font-bold bg-amber-200 border border-[var(--ink)] px-2 py-0.5 rounded-full">
                  Live Editor
                </span>
              </h1>
              <p className="text-xs text-[var(--ink-soft)] font-semibold hidden md:block">
                Edit any field below — changes update in real-time.
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-2">
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileUpload}
              accept=".json"
              className="hidden"
            />

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="button-sketch button-sketch-secondary px-3 py-1.5 text-xs font-bold flex items-center gap-1.5"
              title="Upload previous JSON backup"
            >
              <Upload className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Import</span>
            </button>

            <button
              type="button"
              onClick={exportData}
              className="button-sketch button-sketch-secondary px-3 py-1.5 text-xs font-bold flex items-center gap-1.5"
              title="Download full portfolio as JSON"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Export</span>
            </button>

            <button
              type="button"
              onClick={() => {
                if (confirm("Reset all fields back to Anshuman's original resume details?")) {
                  resetToDefaults();
                }
              }}
              className="button-sketch button-sketch-secondary px-3 py-1.5 text-xs font-bold flex items-center gap-1.5 text-rose-700"
              title="Reset to default resume values"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Reset</span>
            </button>

            <Link
              href="/"
              target="_blank"
              className="button-sketch button-sketch-primary px-3 py-1.5 text-xs font-bold flex items-center gap-1.5"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Preview</span>
            </Link>

            <button
              type="button"
              onClick={saveData}
              disabled={isSaving}
              className="button-sketch button-sketch-accent px-4 py-1.5 text-xs md:text-sm font-bold flex items-center gap-2 text-white bg-[var(--accent)]"
            >
              <Save className="w-4 h-4" />
              <span>{isSaving ? "Saving..." : "Save Changes"}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Admin Content */}
      <main className="max-w-7xl mx-auto px-4 md:px-8 pt-8">
        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-6 border-b-2 border-dashed border-[var(--ink)]/30 scrollbar-thin">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;

            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleTabChange(tab.id)}
                className={`wobbly-sm px-4 py-2 text-sm font-bold flex items-center gap-2 whitespace-nowrap transition-all border-2 ${
                  isActive
                    ? "border-[var(--ink)] bg-[var(--surface-sun)] hard-shadow -translate-y-0.5"
                    : "border-transparent bg-[var(--surface)] text-[var(--ink-soft)] hover:border-[var(--ink)] hover:text-[var(--ink)]"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Content Panels */}
        <div className="pb-16">
          {activeTab === "profile" && <ProfileEditor />}
          {activeTab === "projects" && <ProjectsEditor />}
          {activeTab === "skills" && <SkillsEditor />}
          {activeTab === "journey" && <JourneyEditor />}
          {activeTab === "experience" && <ExperienceEditor />}
          {activeTab === "achievements" && <AchievementsEditor />}
          {activeTab === "services" && <ServicesEditor />}

          {/* Raw JSON Editor */}
          {activeTab === "json" && (
            <div className="border-[3px] border-[var(--ink)] bg-[var(--surface)] p-6 rounded-[18px] hard-shadow space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-hand text-2xl font-bold text-[var(--ink)]">
                    📝 Advanced JSON Direct Editor
                  </h3>
                  <p className="text-xs text-[var(--ink-soft)]">
                    Directly inspect or modify the full portfolio JSON object.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleApplyRawJson}
                  className="button-sketch button-sketch-primary px-4 py-2 text-xs font-bold"
                >
                  Apply JSON to State
                </button>
              </div>

              {jsonError && (
                <div className="p-3 bg-rose-100 border-2 border-rose-500 rounded-[10px] text-rose-800 text-xs font-bold flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4 flex-shrink-0" />
                  <span>{jsonError}</span>
                </div>
              )}

              <textarea
                rows={20}
                value={rawJson}
                onChange={(e) => setRawJson(e.target.value)}
                className="w-full p-4 font-mono text-xs border-2 border-[var(--ink)] rounded-[12px] bg-neutral-900 text-emerald-400 focus:outline-none"
                spellCheck={false}
              ></textarea>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
