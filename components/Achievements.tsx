"use client";

import React from "react";
import { usePortfolio } from "@/context/PortfolioContext";
import { Award, Trophy, Users, Star, ExternalLink } from "lucide-react";

export default function Achievements() {
  const { data } = usePortfolio();
  const { achievements } = data;

  const tilts = ["-rotate-[0.6deg]", "rotate-[0.8deg]", "-rotate-[0.8deg]", "rotate-[0.6deg]"];

  return (
    <section id="achievements" className="relative py-16 md:py-20">
      <div className="mx-auto w-full max-w-5xl px-4 md:px-8">
        <header className="max-w-3xl">
          <p className="font-hand text-2xl md:text-3xl text-[var(--ink-soft)] font-semibold">
            Honors &amp; Recognition
          </p>
          <h2 className="mt-1 text-3xl font-bold leading-tight text-[var(--ink)] sm:text-4xl md:text-5xl">
            Key Achievements
          </h2>
          <p className="mt-3 text-base md:text-lg leading-relaxed text-[var(--ink-soft)]">
            Competitive programming benchmarks, national hackathons, and technical leadership.
          </p>
        </header>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {achievements.map((item, idx) => (
            <article
              key={item.id || idx}
              className={`sketch-card wobbly-md border-[3px] border-[var(--ink)] p-5 md:p-6 text-[var(--ink)] hard-shadow bg-[var(--surface)] ${
                tilts[idx % tilts.length]
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <span className="rounded-[12px] border-2 border-dashed border-[var(--ink)] bg-[var(--surface-sun)] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[var(--ink)]">
                  {item.category}
                </span>
                {item.link && (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[var(--ink-soft)] hover:text-[var(--accent-ink)] transition"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
              </div>

              <h3 className="mt-3 font-hand text-xl md:text-2xl font-bold text-[var(--ink)]">
                {item.title}
              </h3>

              <p className="mt-2 text-sm md:text-base leading-relaxed text-[var(--ink-soft)] font-medium">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
