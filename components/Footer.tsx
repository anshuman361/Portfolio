"use client";

import React from "react";
import Link from "next/link";
import { usePortfolio } from "@/context/PortfolioContext";
import { Shield } from "lucide-react";

export default function Footer() {
  const { data } = usePortfolio();
  const { personal } = data;

  return (
    <footer className="px-4 pb-12 pt-6 md:px-8">
      <div
        className="paper-grid mx-auto w-full max-w-6xl border-[3px] border-[var(--ink)] bg-[var(--surface)] p-6 shadow-[4px_4px_0px_0px_#2d2d2d] md:p-8"
        style={{
          borderRadius: "255px 15px 225px 15px / 15px 225px 15px 255px",
        }}
      >
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <Link
              href="/"
              className="font-hand text-4xl md:text-5xl leading-none text-[var(--ink)] inline-flex items-center gap-0.5"
            >
              {personal.nickname || "Anshuman"}
              <span className="inline-block rotate-[10deg] text-[var(--accent)] font-black">
                !
              </span>
            </Link>
            <p className="mt-2 max-w-md text-base leading-relaxed text-[var(--ink-soft)] font-medium">
              Full-Stack &amp; AI Developer building high-performance, real-time
              web applications with measurable impact.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            <div>
              <p className="scribble-underline text-xs font-bold uppercase tracking-[0.16em] text-[var(--ink-soft)]">
                Navigate
              </p>
              <div className="mt-3 flex flex-col gap-2">
                <a
                  className="text-sm font-bold text-[var(--ink)] transition hover:line-through"
                  href="/"
                >
                  Home
                </a>
                <a
                  className="text-sm font-bold text-[var(--ink)] transition hover:line-through"
                  href="#projects"
                >
                  Projects
                </a>
                <a
                  className="text-sm font-bold text-[var(--ink)] transition hover:line-through"
                  href="#journey"
                >
                  Journey
                </a>
                <a
                  className="text-sm font-bold text-[var(--ink)] transition hover:line-through"
                  href="#skills"
                >
                  Skills
                </a>
                <a
                  className="text-sm font-bold text-[var(--ink)] transition hover:line-through"
                  href="#contact"
                >
                  Contact
                </a>
              </div>
            </div>

            <div>
              <p className="scribble-underline text-xs font-bold uppercase tracking-[0.16em] text-[var(--ink-soft)]">
                Reach Out
              </p>
              <div className="mt-3 flex flex-col gap-2">
                {personal.socialLinks.github && (
                  <a
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm font-bold text-[var(--ink)] transition hover:line-through"
                    href={personal.socialLinks.github}
                  >
                    GitHub
                  </a>
                )}
                {personal.socialLinks.linkedin && (
                  <a
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm font-bold text-[var(--ink)] transition hover:line-through"
                    href={personal.socialLinks.linkedin}
                  >
                    LinkedIn
                  </a>
                )}
                {personal.socialLinks.leetcode && (
                  <a
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm font-bold text-[var(--ink)] transition hover:line-through"
                    href={personal.socialLinks.leetcode}
                  >
                    LeetCode
                  </a>
                )}
                <a
                  className="text-sm font-bold text-[var(--ink)] transition hover:line-through"
                  href={`mailto:${personal.email}`}
                >
                  Email
                </a>
              </div>
            </div>

            <div>
              <p className="scribble-underline text-xs font-bold uppercase tracking-[0.16em] text-[var(--ink-soft)]">
                Focus Areas
              </p>
              <p className="mt-3 text-sm font-bold leading-relaxed text-[var(--ink)]">
                AI SaaS &amp; RAG
                <br />
                Real-time Systems
                <br />
                Full-Stack Architecture
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t-2 border-dashed border-[var(--ink)] pt-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-[var(--ink-soft)] font-medium">
          <div>
            © {new Date().getFullYear()} {personal.name}. Built with Next.js 15
            + Tailwind CSS
          </div>
          <Link
            href="/admin"
            className="flex items-center gap-1 text-xs font-bold text-[var(--ink)] hover:underline"
          >
            <Shield className="w-3.5 h-3.5" />
            @Anshuman
          </Link>
        </div>
      </div>
    </footer>
  );
}
