"use client";

import React from "react";
import { usePortfolio } from "@/context/PortfolioContext";
import { ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/icons/SocialIcons";

export default function Projects() {
  const { data } = usePortfolio();
  const { projects } = data;

  const featured = projects[0];
  const otherProjects = projects.slice(1);

  return (
    <section id="projects" className="relative py-16 md:py-20">
      <div className="mx-auto w-full max-w-5xl px-4 md:px-8">
        <header className="max-w-3xl">
          <p className="font-hand text-2xl md:text-3xl text-[var(--ink-soft)] font-semibold">
            Projects
          </p>
          <h2 className="mt-1 text-3xl font-bold leading-tight text-[var(--ink)] sm:text-4xl md:text-5xl">
            Proof through real product builds
          </h2>
          <p className="mt-3 text-base md:text-lg leading-relaxed text-[var(--ink-soft)]">
            Each project is structured around engineering problem, technical solution, and measurable impact.
          </p>
        </header>

        <div className="mt-12 space-y-10">
          {/* Featured Project */}
          {featured && (
            <article className="sketch-card wobbly-md border-[3px] border-[var(--ink)] p-5 md:p-8 text-[var(--ink)] hard-shadow bg-[var(--surface-sun)] relative">
              {/* Tape decoration */}
              <div className="tape -top-3 right-8 w-24"></div>

              {/* Title & Action Buttons */}
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="font-hand text-xl md:text-2xl text-[var(--ink-soft)] font-bold">
                    {featured.badge || "Featured Build"}
                  </p>
                  <h3 className="text-2xl md:text-3xl font-bold text-[var(--ink)]">
                    {featured.title}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {featured.liveUrl && (
                    <a
                      href={featured.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="button-sketch button-sketch-secondary px-4 py-1.5 text-sm font-bold flex items-center gap-1.5"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      Live Demo
                    </a>
                  )}
                  {featured.codeUrl && (
                    <a
                      href={featured.codeUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="button-sketch button-sketch-primary px-4 py-1.5 text-sm font-bold flex items-center gap-1.5"
                    >
                      <GithubIcon className="w-3.5 h-3.5" />
                      Code
                    </a>
                  )}
                </div>
              </div>

              {/* Tagline */}
              <p className="mt-4 max-w-4xl text-base md:text-lg leading-relaxed text-[var(--ink-soft)]">
                {featured.tagline}
              </p>

              {/* 3 Columns: Problem, Solution, Impact */}
              <div className="mt-6 grid gap-4 md:grid-cols-3">
                <div className="rounded-[16px] border-2 border-[var(--ink)] bg-[var(--surface)] p-4 hard-shadow-sm">
                  <p className="font-hand text-xl md:text-2xl text-[var(--ink)] font-bold">
                    Problem
                  </p>
                  <p className="mt-1 text-sm md:text-base leading-relaxed text-[var(--ink-soft)]">
                    {featured.problem}
                  </p>
                </div>

                <div className="rounded-[16px] border-2 border-[var(--ink)] bg-[var(--surface)] p-4 hard-shadow-sm">
                  <p className="font-hand text-xl md:text-2xl text-[var(--ink)] font-bold">
                    Solution
                  </p>
                  <p className="mt-1 text-sm md:text-base leading-relaxed text-[var(--ink-soft)]">
                    {featured.solution}
                  </p>
                </div>

                <div className="rounded-[16px] border-2 border-[var(--ink)] bg-[var(--surface)] p-4 hard-shadow-sm">
                  <p className="font-hand text-xl md:text-2xl text-[var(--ink)] font-bold">
                    Impact
                  </p>
                  <p className="mt-1 text-sm md:text-base leading-relaxed text-[var(--ink-soft)]">
                    {featured.impact}
                  </p>
                </div>
              </div>

              {/* Lower 2 columns: Metrics & Tech Stack */}
              <div className="mt-6 grid gap-6 md:grid-cols-2">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.17em] text-[var(--ink-soft)]">
                    Metrics & Key Highlights
                  </p>
                  <ul className="mt-3 space-y-2 text-sm md:text-base text-[var(--ink)]">
                    {featured.metrics.map((metric, mIdx) => (
                      <li key={mIdx} className="checkline font-medium">
                        <span>{metric}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.17em] text-[var(--ink-soft)]">
                    Tech Stack
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {featured.techStack.map((tech, tIdx) => (
                      <span
                        key={tIdx}
                        className="rounded-[12px] border-2 border-[var(--ink)] bg-[var(--paper-dark)] px-3 py-1 text-xs md:text-sm font-bold text-[var(--ink)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          )}

          {/* Other Projects / Case Studies */}
          {otherProjects.length > 0 && (
            <div className="grid gap-8 lg:grid-cols-2">
              {otherProjects.map((project, idx) => (
                <article
                  key={project.id || idx}
                  className="sketch-card wobbly-md border-[3px] border-[var(--ink)] p-5 md:p-6 text-[var(--ink)] hard-shadow bg-[var(--surface)] relative rotate-[0.6deg]"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="font-hand text-xl text-[var(--ink-soft)] font-bold">
                        {project.badge || "Case Study"}
                      </p>
                      <h3 className="text-xl md:text-2xl font-bold text-[var(--ink)]">
                        {project.title}
                      </h3>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="button-sketch button-sketch-secondary px-3 py-1 text-xs font-bold flex items-center gap-1"
                        >
                          <ExternalLink className="w-3 h-3" />
                          Live
                        </a>
                      )}
                      {project.codeUrl && (
                        <a
                          href={project.codeUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="button-sketch button-sketch-primary px-3 py-1 text-xs font-bold flex items-center gap-1"
                        >
                          <GithubIcon className="w-3 h-3" />
                          Code
                        </a>
                      )}
                    </div>
                  </div>

                  <p className="mt-3 text-sm md:text-base leading-relaxed text-[var(--ink-soft)]">
                    {project.tagline}
                  </p>

                  <div className="mt-4 grid gap-3">
                    <div className="rounded-[14px] border-2 border-[var(--ink)] bg-[var(--paper-bg)] p-3 hard-shadow-sm">
                      <p className="font-hand text-lg font-bold text-[var(--ink)]">Problem</p>
                      <p className="text-xs md:text-sm text-[var(--ink-soft)] mt-0.5">
                        {project.problem}
                      </p>
                    </div>
                    <div className="rounded-[14px] border-2 border-[var(--ink)] bg-[var(--paper-bg)] p-3 hard-shadow-sm">
                      <p className="font-hand text-lg font-bold text-[var(--ink)]">Solution</p>
                      <p className="text-xs md:text-sm text-[var(--ink-soft)] mt-0.5">
                        {project.solution}
                      </p>
                    </div>
                    <div className="rounded-[14px] border-2 border-[var(--ink)] bg-[var(--paper-bg)] p-3 hard-shadow-sm">
                      <p className="font-hand text-lg font-bold text-[var(--ink)]">Impact</p>
                      <p className="text-xs md:text-sm text-[var(--ink-soft)] mt-0.5">
                        {project.impact}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 space-y-4">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--ink-soft)]">
                        Metrics
                      </p>
                      <ul className="mt-2 space-y-1.5 text-xs md:text-sm text-[var(--ink)]">
                        {project.metrics.map((m, mi) => (
                          <li key={mi} className="checkline font-medium">
                            <span>{m}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--ink-soft)]">
                        Tech Stack
                      </p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {project.techStack.map((t, ti) => (
                          <span
                            key={ti}
                            className="rounded-[10px] border-2 border-[var(--ink)] bg-[var(--paper-dark)] px-2.5 py-0.5 text-xs font-semibold text-[var(--ink)]"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
