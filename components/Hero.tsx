"use client";

import React from "react";
import { usePortfolio } from "@/context/PortfolioContext";
import { Sparkles, Calendar, ArrowRight, Check, Code2 } from "lucide-react";

export default function Hero() {
  const { data } = usePortfolio();
  const { personal, heroChecklist } = data;

  return (
    <section id="home" className="relative overflow-hidden pb-12 pt-16 md:pt-20">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 md:px-8 lg:grid-cols-[1.08fr_0.92fr] lg:items-start">
        {/* Left Column: Headline & Bio */}
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2">
            <p className="font-hand text-2xl md:text-3xl text-[var(--ink-soft)] font-medium">
              {personal.tagline}
            </p>
          </div>

          <h1 className="text-4xl font-bold leading-[1.08] text-[var(--ink)] sm:text-5xl md:text-6xl max-w-2xl">
            {personal.heroHeadline}
          </h1>

          <p className="max-w-2xl text-base leading-relaxed text-[var(--ink-soft)] md:text-lg">
            {personal.heroSubtitle}
          </p>

          {/* Action Buttons */}
          <div className="relative pt-3 flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className="button-sketch button-sketch-primary inline-flex min-h-12 items-center justify-center px-6 py-2.5 text-lg font-bold"
            >
              Hire Me
            </a>
            <a
              href={`mailto:${personal.email}`}
              className="button-sketch button-sketch-secondary inline-flex min-h-12 items-center justify-center px-6 py-2.5 text-lg font-bold"
            >
              Let&apos;s Build Together
            </a>

            {/* Hand-drawn curved arrow SVG */}
            <svg
              viewBox="0 0 170 70"
              fill="none"
              className="h-16 w-36 text-[var(--ink)] absolute -top-11 left-48 hidden md:block pointer-events-none"
              aria-hidden="true"
            >
              <path
                d="M7 16C48 9 93 18 129 36"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
              ></path>
              <path
                d="M121 18C135 27 147 38 158 50"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
              ></path>
              <path
                d="M132 52C141 50 151 48 161 45"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
              ></path>
            </svg>
          </div>

          {/* Slogan */}
          <p className="pt-2 font-hand text-2xl md:text-3xl text-[var(--accent-ink)] font-bold">
            {personal.heroQuote}
          </p>
        </div>

        {/* Right Column: Sketch Profile Card */}
        <div className="relative">
          <article
            className="sketch-card wobbly-md border-[3px] border-[var(--ink)] p-6 md:p-7 text-[var(--ink)] hard-shadow bg-[var(--surface-sun)] relative rotate-[1.2deg]"
          >
            {/* Top Tape decoration */}
            <div className="tape -top-3 left-8 w-24"></div>

            {/* Top Header: Avatar & Status Badge */}
            <div className="flex items-center justify-between gap-4">
              <div className="wobbly-sm relative h-16 w-16 -rotate-3 overflow-hidden border-[3px] border-[var(--ink)] bg-[var(--surface)] hard-shadow-sm flex items-center justify-center">
                {personal.avatarUrl && personal.avatarUrl !== "/profile.png" ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={personal.avatarUrl}
                    alt={personal.name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-amber-100 flex flex-col items-center justify-center text-[var(--ink)]">
                    <span className="font-hand text-2xl font-black">
                      {personal.nickname?.slice(0, 2).toUpperCase() || "AP"}
                    </span>
                    <span className="text-[9px] font-bold uppercase tracking-wider">NIT-B</span>
                  </div>
                )}
              </div>

              {/* Status Badge */}
              <div className="flex items-center gap-2 rounded-[12px] border-2 border-dashed border-[var(--ink)] bg-[var(--surface)] px-3 py-1.5 hard-shadow-sm">
                <span className="relative inline-flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75"></span>
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-600"></span>
                </span>
                <span className="text-xs font-bold text-[var(--ink)]">
                  {personal.availabilityStatus || "Available for work"}
                </span>
              </div>
            </div>

            {/* Heading */}
            <h2 className="mt-5 text-2xl md:text-3xl font-bold leading-tight text-[var(--ink)]">
              What I bring to the table{" "}
              <span className="inline-block rotate-[12deg] text-[var(--accent)] font-black">?</span>
            </h2>

            {/* Bullet points */}
            <ul className="mt-4 space-y-3 text-[15px] md:text-base text-[var(--ink)]">
              {heroChecklist.map((item, idx) => (
                <li key={idx} className="checkline font-medium">
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* Book a meeting button */}
            <div className="mt-6">
              <a
                href={personal.meetingLink || `mailto:${personal.email}`}
                target="_blank"
                rel="noreferrer"
                className="button-sketch button-sketch-accent w-full py-3 text-base font-bold flex items-center justify-center gap-2 text-white"
              >
                <Calendar className="w-4 h-4" />
                Book a Meeting / Chat
              </a>
            </div>

            {/* Currently open for pill */}
            <div className="mt-5 rounded-[18px] border-2 border-[var(--ink)] bg-[var(--surface)] p-4 hard-shadow-sm">
              <p className="text-xs uppercase tracking-[0.16em] font-bold text-[var(--ink-soft)]">
                Currently open for
              </p>
              <p className="mt-1 text-base md:text-lg font-bold text-[var(--ink)]">
                {personal.openForRoles}
              </p>
              {personal.openForSecondary && (
                <p className="text-xs md:text-sm text-[var(--ink-soft)] font-medium mt-0.5">
                  {personal.openForSecondary}
                </p>
              )}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
