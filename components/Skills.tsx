"use client";

import React from "react";
import { usePortfolio } from "@/context/PortfolioContext";

export default function Skills() {
  const { data } = usePortfolio();
  const { skills } = data;

  const tiltClasses = ["-rotate-[0.8deg]", "rotate-[0.8deg]"];

  return (
    <section id="skills" className="relative py-16 md:py-20">
      <div className="mx-auto w-full max-w-5xl px-4 md:px-8">
        <header className="max-w-3xl">
          <p className="font-hand text-2xl md:text-3xl text-[var(--ink-soft)] font-semibold">
            Skills
          </p>
          <h2 className="mt-1 text-3xl font-bold leading-tight text-[var(--ink)] sm:text-4xl md:text-5xl">
            Tech stack I use to build fast and reliably
          </h2>
          <p className="mt-3 text-base md:text-lg leading-relaxed text-[var(--ink-soft)]">
            Organized by execution area so engineering leaders and clients can quickly map capability to project needs.
          </p>
        </header>

        <div className="mt-10">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {skills.map((category, idx) => (
              <article
                key={category.name || idx}
                className={`sketch-card wobbly-md border-[3px] border-[var(--ink)] p-5 md:p-6 text-[var(--ink)] hard-shadow bg-[var(--surface)] ${
                  tiltClasses[idx % tiltClasses.length]
                }`}
              >
                <h3 className="font-hand text-2xl md:text-3xl text-[var(--ink)] font-bold">
                  {category.name}
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {category.skills.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="rounded-[14px] border-2 border-[var(--ink)] bg-[var(--paper-dark)] px-3 py-1.5 text-xs md:text-sm font-semibold tracking-[0.02em] text-[var(--ink)] transition-transform hover:scale-105 hover:bg-[var(--surface-sun)]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
