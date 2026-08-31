"use client";

import React from "react";
import { usePortfolio } from "@/context/PortfolioContext";

export default function Journey() {
  const { data } = usePortfolio();
  const { journey } = data;

  const tiltClasses = ["-rotate-1", "rotate-1", "-rotate-1", "rotate-1"];

  return (
    <section id="journey" className="relative py-16 md:py-20">
      <div className="mx-auto w-full max-w-5xl px-4 md:px-8">
        <header className="max-w-3xl">
          <p className="font-hand text-2xl md:text-3xl text-[var(--ink-soft)] font-semibold">
            Milestones
          </p>
          <h2 className="mt-1 text-3xl font-bold leading-tight text-[var(--ink)] sm:text-4xl md:text-5xl">
            My Journey
          </h2>
        </header>

        <div className="mt-12 relative">
          {/* Sinuous dashed line connecting milestones */}
          <svg
            className="pointer-events-none absolute left-[8%] right-[8%] top-14 hidden h-16 w-[84%] md:block"
            viewBox="0 0 1000 120"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M15 84 C 240 18, 520 118, 985 48"
              stroke="var(--paper-dark)"
              strokeWidth="8"
              strokeDasharray="18 16"
              strokeLinecap="round"
            ></path>
          </svg>

          {/* Milestone Items */}
          <div className="grid gap-8 md:grid-cols-3 md:gap-6">
            {journey.map((step, idx) => (
              <div
                key={step.id || idx}
                className="text-center transition-transform hover:scale-105 duration-200"
              >
                <div className="mx-auto max-w-xs">
                  {/* Number Badge */}
                  <div
                    className={`mx-auto inline-flex h-24 w-24 md:h-28 md:w-28 items-center justify-center border-[4px] border-[var(--ink)] bg-white text-4xl md:text-5xl font-bold text-[var(--ink)] shadow-[6px_6px_0px_0px_#2d2d2d] ${
                      tiltClasses[idx % tiltClasses.length]
                    }`}
                    style={{ borderRadius: "10px 14px 10px 14px / 12px 9px 13px 10px" }}
                  >
                    {step.num || idx + 1}
                  </div>

                  {/* Title */}
                  <p className="mt-6 text-xl md:text-2xl font-bold leading-tight text-[var(--ink)]">
                    {step.title}
                  </p>

                  {/* Subtitle */}
                  {step.subtitle && (
                    <p className="mt-2 text-sm md:text-base text-[var(--ink-soft)] font-medium leading-snug">
                      {step.subtitle}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
