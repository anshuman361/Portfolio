"use client";

import React from "react";
import { usePortfolio } from "@/context/PortfolioContext";

export default function About() {
  const { data } = usePortfolio();
  const { personal } = data;
  const { aboutMe } = personal;

  return (
    <section id="about" className="relative py-16 md:py-20">
      <div className="mx-auto w-full max-w-5xl px-4 md:px-8">
        <header className="max-w-3xl">
          <p className="font-hand text-2xl md:text-3xl text-[var(--ink-soft)] font-semibold">
            About
          </p>
          <h2 className="mt-1 text-3xl font-bold leading-tight text-[var(--ink)] sm:text-4xl md:text-5xl">
            Builder mindset with product ownership
          </h2>
          <p className="mt-3 text-base md:text-lg leading-relaxed text-[var(--ink-soft)]">
            {aboutMe.intro}
          </p>
        </header>

        <div className="mt-10">
          <article className="sketch-card wobbly-md border-[3px] border-[var(--ink)] p-6 md:p-8 text-[var(--ink)] hard-shadow bg-[var(--surface-sun)] relative -rotate-[0.9deg]">
            {/* Top Tape */}
            <div className="tape -top-3 left-10 w-24"></div>

            <p className="text-base md:text-lg leading-relaxed text-[var(--ink-soft)] font-medium">
              {aboutMe.description}
            </p>

            {/* 3 Core Value Cards */}
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {aboutMe.cards.map((card, idx) => (
                <div
                  key={idx}
                  className="wobbly-md rounded-[16px] border-2 border-[var(--ink)] bg-[var(--surface)] p-4 md:p-5 hard-shadow-sm transition-transform hover:scale-102"
                >
                  <p className="font-hand text-lg md:text-xl font-bold text-[var(--ink)] mb-1">
                    {card.title}
                  </p>
                  <p className="text-xs md:text-sm leading-relaxed text-[var(--ink-soft)]">
                    {card.text}
                  </p>
                </div>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
