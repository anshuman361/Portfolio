"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePortfolio } from "@/context/PortfolioContext";
import { Menu, X, Shield, Sparkles, ExternalLink } from "lucide-react";

export default function Navbar() {
  const { data } = usePortfolio();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: "Projects", href: "#projects" },
    { name: "Journey", href: "#journey" },
    { name: "Skills", href: "#skills" },
    { name: "Experience", href: "#experience" },
    { name: "Achievements", href: "#achievements" },
    { name: "Services", href: "#services" },
    { name: "About", href: "#about" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header className="sticky top-0 z-50 px-4 pb-3 pt-4 transition-transform duration-300 md:px-8 translate-y-0">
      <nav
        className="paper-grid mx-auto flex w-full max-w-6xl items-center justify-between border-[3px] border-[var(--ink)] bg-[var(--surface)]/95 px-4 py-3 shadow-[4px_4px_0px_0px_#2d2d2d] backdrop-blur-sm"
        style={{
          borderRadius: "255px 15px 225px 15px / 15px 225px 15px 255px",
        }}
      >
        {/* Brand Logo */}
        <Link
          href="/"
          className="font-hand text-3xl md:text-4xl leading-none text-[var(--ink)] tracking-tight hover:-rotate-2 transition-transform inline-flex items-center gap-0.5"
        >
          {data.personal.nickname || "Anshuman"}
          <span className="inline-block rotate-[12deg] text-[var(--accent)] font-black">
            !
          </span>
        </Link>

        {/* Desktop Nav Links */}
        <div className="hidden items-center gap-1.5 lg:gap-2 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="wobbly-sm border-2 border-transparent px-2.5 py-1 text-sm font-semibold text-[var(--ink)] transition duration-100 hover:-rotate-2 hover:border-[var(--ink)] hover:bg-[var(--surface-sun)]"
            >
              <span className="scribble-underline">{link.name}</span>
            </a>
          ))}

          {/* Admin Page Quick Link */}
          {/* <Link
            href="/admin"
            className="wobbly-sm border-2 border-[var(--ink)] bg-[var(--surface-mint)] px-2.5 py-1 text-xs font-bold text-[var(--ink)] transition duration-100 hover:rotate-2 hover:bg-[var(--accent)] hover:text-white hard-shadow-sm flex items-center gap-1 ml-1"
            title="Admin Dashboard: Modify website details"
          >
            <Shield className="w-3.5 h-3.5" />
            <span>Admin</span>
          </Link> */}

          {/* Hire Me CTA Button */}
          <a
            href="#contact"
            className="button-sketch button-sketch-primary ml-1 px-4 py-1.5 text-sm font-bold tracking-wide"
          >
            Hire Me
          </a>
        </div>

        {/* Mobile Menu Trigger */}
        <div className="flex items-center gap-2 md:hidden">
          <Link
            href="/admin"
            className="wobbly-sm border-2 border-[var(--ink)] bg-[var(--surface-mint)] p-1.5 text-xs font-bold text-[var(--ink)] hard-shadow-sm flex items-center gap-1"
          >
            <Shield className="w-4 h-4" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="button-sketch button-sketch-secondary p-2 text-[var(--ink)]"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div
          className="md:hidden mx-auto mt-2 max-w-6xl border-[3px] border-[var(--ink)] bg-[var(--surface)] p-5 shadow-[4px_4px_0px_0px_#2d2d2d] paper-grid animate-in fade-in slide-in-from-top-4 duration-200"
          style={{ borderRadius: "22px 35px 24px 30px / 30px 24px 32px 20px" }}
        >
          <div className="flex flex-col gap-2.5">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="wobbly-sm border-2 border-dashed border-[var(--ink)]/40 px-3 py-2 text-base font-bold text-[var(--ink)] hover:bg-[var(--surface-sun)] hover:border-[var(--ink)] transition"
              >
                {link.name}
              </a>
            ))}
            <div className="pt-2 flex flex-col gap-2 border-t-2 border-dashed border-[var(--ink)]">
              <Link
                href="/admin"
                onClick={() => setMobileMenuOpen(false)}
                className="button-sketch button-sketch-secondary w-full py-2.5 text-center font-bold flex items-center justify-center gap-2 text-sm"
              >
                <Shield className="w-4 h-4" />
                Modify Details (Admin CMS)
              </Link>
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="button-sketch button-sketch-primary w-full py-2.5 text-center font-bold text-sm"
              >
                Hire Me
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
