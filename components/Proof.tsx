"use client";

import React from "react";
import { usePortfolio } from "@/context/PortfolioContext";

export default function Proof() {
  const { data } = usePortfolio();
  const { proofStats } = data;

  const bgClasses: Record<string, string> = {
    surface: "bg-[var(--surface)]",
    mint: "bg-[var(--surface-mint)]",
    sun: "bg-[var(--surface-sun)]",
  };

  const tilts = ["-rotate-[1deg]", "rotate-[1.2deg]", "-rotate-[0.75deg]", "rotate-[0.8deg]"];

  return (
    <section id="proof" className="relative py-16 md:py-20 pt-8">
      <div className="mx-auto w-full max-w-5xl px-4 md:px-8">
        <header className="max-w-3xl">
          <p className="font-hand text-2xl md:text-3xl text-[var(--ink-soft)] font-semibold">
            Proof
          </p>
          <h2 className="mt-1 text-3xl font-bold leading-tight text-[var(--ink)] sm:text-4xl md:text-5xl">
            Credibility at a glance
          </h2>
          <p className="mt-3 text-base md:text-lg leading-relaxed text-[var(--ink-soft)]">
            The numbers below reflect a relentless focus on algorithmic problem-solving and shipping full-stack systems.
          </p>
        </header>

        <div className="mt-10">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {proofStats.map((stat, idx) => {
              const bg = bgClasses[stat.bgType || "surface"] || "bg-[var(--surface)]";
              const tilt = tilts[idx % tilts.length];

              return (
                <article
                  key={stat.id || idx}
                  className={`sketch-card wobbly-md border-[3px] border-[var(--ink)] p-5 md:p-6 text-[var(--ink)] hard-shadow ${bg} ${tilt}`}
                >
                  <p className="font-hand text-3xl md:text-4xl font-bold text-[var(--ink)]">
                    {stat.value}
                  </p>
                  <p className="mt-2 text-base md:text-lg font-bold text-[var(--ink)]">
                    {stat.label}
                  </p>
                  <p className="mt-1 text-xs md:text-sm text-[var(--ink-soft)] font-medium">
                    {stat.sublabel}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
