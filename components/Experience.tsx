"use client";

import React from "react";
import { usePortfolio } from "@/context/PortfolioContext";
import { Briefcase, Calendar, MapPin } from "lucide-react";

export default function Experience() {
  const { data } = usePortfolio();
  const { experience } = data;

  return (
    <section id="experience" className="relative py-16 md:py-20">
      <div className="mx-auto w-full max-w-5xl px-4 md:px-8">
        <header className="max-w-3xl">
          <p className="font-hand text-2xl md:text-3xl text-[var(--ink-soft)] font-semibold">
            Experience
          </p>
          <h2 className="mt-1 text-3xl font-bold leading-tight text-[var(--ink)] sm:text-4xl md:text-5xl">
            Where I&apos;ve engineered systems
          </h2>
          <p className="mt-3 text-base md:text-lg leading-relaxed text-[var(--ink-soft)]">
            Hands-on software development experience building real production APIs, authentication, and payment workflows.
          </p>
        </header>

        <div className="mt-10 space-y-6">
          {experience.map((exp, idx) => (
            <article
              key={exp.id || idx}
              className="sketch-card wobbly-md border-[3px] border-[var(--ink)] p-6 md:p-8 text-[var(--ink)] hard-shadow bg-[var(--surface)] relative rotate-[0.4deg]"
            >
              {/* Tape on top left */}
              <div className="tape -top-3 left-6 w-20"></div>

              <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 border-b-2 border-dashed border-[var(--ink)]/30 pb-4">
                <div>
                  <h3 className="text-xl md:text-2xl font-bold text-[var(--ink)]">
                    {exp.role}
                  </h3>
                  <p className="font-hand text-lg md:text-xl text-[var(--accent-ink)] font-bold">
                    {exp.company}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 text-xs md:text-sm font-semibold text-[var(--ink-soft)]">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {exp.period}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" />
                    {exp.location}
                  </span>
                </div>
              </div>

              {/* Bullet points */}
              <ul className="mt-5 space-y-3 text-sm md:text-base text-[var(--ink)]">
                {exp.points.map((pt, pIdx) => (
                  <li key={pIdx} className="checkline font-medium leading-relaxed">
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>

              {/* Tech Stack tags if any */}
              {exp.techStack && exp.techStack.length > 0 && (
                <div className="mt-6 pt-4 border-t-2 border-dashed border-[var(--ink)]/30 flex flex-wrap items-center gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-[var(--ink-soft)] mr-1">
                    Technologies:
                  </span>
                  {exp.techStack.map((tech, tIdx) => (
                    <span
                      key={tIdx}
                      className="rounded-[10px] border-2 border-[var(--ink)] bg-[var(--paper-dark)] px-2.5 py-0.5 text-xs font-bold text-[var(--ink)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
