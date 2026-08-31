"use client";

import React from "react";
import { usePortfolio } from "@/context/PortfolioContext";
import { ServiceItem, ProofStat } from "@/types/portfolio";
import { Plus, Trash2 } from "lucide-react";

export default function ServicesEditor() {
  const { data, updateData } = usePortfolio();
  const { services, proofStats } = data;

  // Proof stats handlers
  const updateProofStat = (id: string, field: keyof ProofStat, value: any) => {
    updateData((prev) => ({
      ...prev,
      proofStats: prev.proofStats.map((s) => (s.id === id ? { ...s, [field]: value } : s)),
    }));
  };

  const addProofStat = () => {
    const newStat: ProofStat = {
      id: `stat-${Date.now()}`,
      value: "99%",
      label: "Metric Label",
      sublabel: "Supporting details",
      bgType: "surface",
    };
    updateData((prev) => ({
      ...prev,
      proofStats: [...prev.proofStats, newStat],
    }));
  };

  const removeProofStat = (id: string) => {
    updateData((prev) => ({
      ...prev,
      proofStats: prev.proofStats.filter((s) => s.id !== id),
    }));
  };

  // Services handlers
  const updateService = (id: string, field: keyof ServiceItem, value: any) => {
    updateData((prev) => ({
      ...prev,
      services: prev.services.map((s) => (s.id === id ? { ...s, [field]: value } : s)),
    }));
  };

  const addService = () => {
    const newService: ServiceItem = {
      id: `srv-${Date.now()}`,
      title: "New Service Offering",
      description: "Comprehensive end-to-end delivery of specialized software features.",
      features: ["Deliverable item 1", "Deliverable item 2", "Deliverable item 3"],
      bgType: "surface",
    };
    updateData((prev) => ({
      ...prev,
      services: [...prev.services, newService],
    }));
  };

  const removeService = (id: string) => {
    updateData((prev) => ({
      ...prev,
      services: prev.services.filter((s) => s.id !== id),
    }));
  };

  const handleFeatureChange = (srvId: string, fIdx: number, value: string) => {
    updateData((prev) => ({
      ...prev,
      services: prev.services.map((s) => {
        if (s.id !== srvId) return s;
        const newFeats = [...s.features];
        newFeats[fIdx] = value;
        return { ...s, features: newFeats };
      }),
    }));
  };

  const addFeature = (srvId: string) => {
    updateData((prev) => ({
      ...prev,
      services: prev.services.map((s) => {
        if (s.id !== srvId) return s;
        return { ...s, features: [...s.features, "New key capability"] };
      }),
    }));
  };

  const removeFeature = (srvId: string, fIdx: number) => {
    updateData((prev) => ({
      ...prev,
      services: prev.services.map((s) => {
        if (s.id !== srvId) return s;
        return { ...s, features: s.features.filter((_, i) => i !== fIdx) };
      }),
    }));
  };

  return (
    <div className="space-y-10 animate-in fade-in duration-200">
      {/* Proof Stats */}
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 className="font-hand text-3xl font-bold text-[var(--ink)]">
              📊 Proof &amp; Stat Counters
            </h3>
            <p className="text-sm text-[var(--ink-soft)] font-medium">
              The 4 highlight cards under &quot;Proof: Credibility at a glance&quot;.
            </p>
          </div>
          <button
            type="button"
            onClick={addProofStat}
            className="button-sketch button-sketch-secondary px-3.5 py-1.5 text-xs font-bold flex items-center gap-1"
          >
            <Plus className="w-3.5 h-3.5" />
            Add Stat Card
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {proofStats.map((stat) => (
            <div
              key={stat.id}
              className="border-[3px] border-[var(--ink)] bg-[var(--surface)] p-4 rounded-[16px] hard-shadow space-y-3 relative"
            >
              <div className="flex items-center justify-between">
                <select
                  value={stat.bgType || "surface"}
                  onChange={(e) => updateProofStat(stat.id, "bgType", e.target.value)}
                  className="text-xs font-bold px-2 py-0.5 border border-[var(--ink)] rounded-[6px] bg-white"
                >
                  <option value="surface">White</option>
                  <option value="mint">Mint Blue</option>
                  <option value="sun">Sun Yellow</option>
                </select>
                <button
                  type="button"
                  onClick={() => removeProofStat(stat.id)}
                  className="p-1 text-rose-600 hover:bg-rose-100 rounded"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-[var(--ink-soft)]">
                  Big Metric Value
                </label>
                <input
                  type="text"
                  value={stat.value}
                  onChange={(e) => updateProofStat(stat.id, "value", e.target.value)}
                  className="w-full px-2 py-1 text-base font-bold font-hand border-2 border-[var(--ink)] rounded-[8px]"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-[var(--ink-soft)]">
                  Title Label
                </label>
                <input
                  type="text"
                  value={stat.label}
                  onChange={(e) => updateProofStat(stat.id, "label", e.target.value)}
                  className="w-full px-2 py-1 text-xs font-bold border-2 border-[var(--ink)] rounded-[8px]"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-[var(--ink-soft)]">
                  Sublabel / Notes
                </label>
                <input
                  type="text"
                  value={stat.sublabel}
                  onChange={(e) => updateProofStat(stat.id, "sublabel", e.target.value)}
                  className="w-full px-2 py-1 text-xs border-2 border-[var(--ink)] rounded-[8px]"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Services List */}
      <div className="space-y-5 pt-6 border-t-2 border-dashed border-[var(--ink)]/40">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 className="font-hand text-3xl font-bold text-[var(--ink)]">
              ⚙️ Services &amp; Capabilities
            </h3>
            <p className="text-sm text-[var(--ink-soft)] font-medium">
              What you can help teams or clients build and ship.
            </p>
          </div>
          <button
            type="button"
            onClick={addService}
            className="button-sketch button-sketch-primary px-4 py-2 text-sm font-bold flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Add Service Card
          </button>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {services.map((srv) => (
            <div
              key={srv.id}
              className="border-[3px] border-[var(--ink)] bg-[var(--surface)] p-5 md:p-6 rounded-[18px] hard-shadow space-y-4"
            >
              <div className="flex items-center justify-between gap-3">
                <input
                  type="text"
                  value={srv.title}
                  onChange={(e) => updateService(srv.id, "title", e.target.value)}
                  className="font-bold text-lg text-[var(--ink)] px-2 py-1 border-2 border-[var(--ink)] rounded-[8px] flex-1 bg-[var(--paper-bg)]"
                />
                <select
                  value={srv.bgType || "surface"}
                  onChange={(e) => updateService(srv.id, "bgType", e.target.value)}
                  className="text-xs font-bold px-2 py-1 border border-[var(--ink)] rounded-[6px] bg-white"
                >
                  <option value="surface">White Background</option>
                  <option value="mint">Mint Blue Background</option>
                </select>
                <button
                  type="button"
                  onClick={() => removeService(srv.id)}
                  className="p-1.5 border-2 border-[var(--ink)] rounded-[8px] bg-rose-100 text-rose-700 hover:bg-rose-200"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[var(--ink-soft)] mb-1">
                  Service Description
                </label>
                <textarea
                  rows={2}
                  value={srv.description}
                  onChange={(e) => updateService(srv.id, "description", e.target.value)}
                  className="w-full px-3 py-1.5 text-xs md:text-sm border-2 border-[var(--ink)] rounded-[10px] bg-white"
                ></textarea>
              </div>

              {/* Feature checklines */}
              <div className="space-y-2 pt-2 border-t border-dashed border-[var(--ink)]/30">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold uppercase tracking-wider text-[var(--ink-soft)]">
                    Feature Bullet Points (✓)
                  </label>
                  <button
                    type="button"
                    onClick={() => addFeature(srv.id)}
                    className="button-sketch button-sketch-secondary px-2 py-0.5 text-xs font-bold flex items-center gap-1"
                  >
                    <Plus className="w-3 h-3" />
                    Add Feature
                  </button>
                </div>

                <div className="space-y-2">
                  {srv.features.map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-center gap-2">
                      <input
                        type="text"
                        value={feat}
                        onChange={(e) => handleFeatureChange(srv.id, fIdx, e.target.value)}
                        className="flex-1 px-3 py-1.5 text-xs border-2 border-[var(--ink)] rounded-[8px] bg-white"
                      />
                      <button
                        type="button"
                        onClick={() => removeFeature(srv.id, fIdx)}
                        className="p-1.5 border border-[var(--ink)] rounded-[8px] bg-rose-100 text-rose-700 hover:bg-rose-200"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
