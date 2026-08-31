"use client";

import React from "react";
import { usePortfolio } from "@/context/PortfolioContext";

export default function Services() {
  const { data } = usePortfolio();
  const { services } = data;

  const bgClasses: Record<string, string> = {
    surface: "bg-[var(--surface)]",
    mint: "bg-[var(--surface-mint)]",
    sun: "bg-[var(--surface-sun)]",
  };

  const tilts = ["-rotate-[0.8deg]", "rotate-[0.8deg]", "-rotate-[0.8deg]", "rotate-[0.8deg]"];

  return (
    <section id="services" className="relative py-16 md:py-20">
      <div className="mx-auto w-full max-w-5xl px-4 md:px-8">
        <header className="max-w-3xl">
          <p className="font-hand text-2xl md:text-3xl text-[var(--ink-soft)] font-semibold">
            Services
          </p>
          <h2 className="mt-1 text-3xl font-bold leading-tight text-[var(--ink)] sm:text-4xl md:text-5xl">
            What I can help you ship
          </h2>
          <p className="mt-3 text-base md:text-lg leading-relaxed text-[var(--ink-soft)]">
            Engineering execution across full-stack product development, AI integration, and high-throughput systems.
          </p>
        </header>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {services.map((srv, idx) => {
            const bg = bgClasses[srv.bgType || "surface"] || (idx % 2 === 1 ? "bg-[var(--surface-mint)]" : "bg-[var(--surface)]");
            const tilt = tilts[idx % tilts.length];

            return (
              <article
                key={srv.id || idx}
                className={`sketch-card wobbly-md border-[3px] border-[var(--ink)] p-6 md:p-7 text-[var(--ink)] hard-shadow ${bg} ${tilt}`}
              >
                <h3 className="text-xl md:text-2xl font-bold text-[var(--ink)]">
                  {srv.title}
                </h3>
                <p className="mt-3 text-sm md:text-base leading-relaxed text-[var(--ink-soft)]">
                  {srv.description}
                </p>

                <ul className="mt-5 space-y-2 text-sm md:text-base text-[var(--ink)]">
                  {srv.features.map((feat, fIdx) => (
                    <li key={fIdx} className="checkline font-medium">
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
