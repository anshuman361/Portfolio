"use client";

import React, { useState } from "react";
import { usePortfolio } from "@/context/PortfolioContext";
import { Mail, Phone, CheckCircle2, FileText, Send } from "lucide-react";
import { GithubIcon, LinkedinIcon, LeetCodeIcon } from "@/components/icons/SocialIcons";

export default function Contact() {
  const { data } = usePortfolio();
  const { personal } = data;

  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormState({ name: "", email: "", message: "" });
      setTimeout(() => setIsSubmitted(false), 5000);
    }, 600);
  };

  return (
    <section id="contact" className="relative py-16 md:py-20 pb-24">
      <div className="mx-auto w-full max-w-5xl px-4 md:px-8">
        <header className="max-w-3xl">
          <p className="font-hand text-2xl md:text-3xl text-[var(--ink-soft)] font-semibold">
            Contact
          </p>
          <h2 className="mt-1 text-3xl font-bold leading-tight text-[var(--ink)] sm:text-4xl md:text-5xl">
            Let&apos;s build something impactful.
          </h2>
          <p className="mt-3 text-base md:text-lg leading-relaxed text-[var(--ink-soft)]">
            Whether you are hiring for a software engineering role, building an AI product, or exploring full-stack SaaS builds, feel free to reach out.
          </p>
        </header>

        <div className="mt-10">
          <article className="sketch-card wobbly-md border-[3px] border-[var(--ink)] p-6 md:p-8 text-[var(--ink)] hard-shadow bg-[var(--surface-mint)] relative -rotate-[0.9deg]">
            {/* Top Tape */}
            <div className="tape -top-3 right-8 w-24"></div>

            <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] items-start">
              {/* Left Column: Direct channels & links */}
              <div>
                <p className="text-xs uppercase tracking-[0.16em] font-bold text-[var(--ink-soft)]">
                  Primary channel
                </p>
                <a
                  href={`mailto:${personal.email}`}
                  className="mt-2 block text-xl md:text-2xl font-bold text-[var(--ink)] underline decoration-[var(--accent-ink)] decoration-2 underline-offset-4 hover:text-[var(--accent-ink)] transition"
                >
                  {personal.email}
                </a>

                {personal.phone && (
                  <div className="mt-4 flex items-center gap-2 text-base font-bold text-[var(--ink)]">
                    <Phone className="w-4 h-4 text-[var(--ink-soft)]" />
                    <a href={`tel:${personal.phone}`} className="hover:underline">
                      {personal.phone}
                    </a>
                  </div>
                )}

                <div className="mt-6 flex flex-wrap gap-2.5 text-sm font-bold text-[var(--ink)]">
                  {personal.socialLinks.linkedin && (
                    <a
                      href={personal.socialLinks.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-[12px] border-2 border-[var(--ink)] bg-[var(--surface)] px-3.5 py-1.5 hard-shadow-sm hover:-rotate-2 transition-transform flex items-center gap-1.5"
                    >
                      <LinkedinIcon className="w-3.5 h-3.5 text-blue-600" />
                      LinkedIn
                    </a>
                  )}
                  {personal.socialLinks.github && (
                    <a
                      href={personal.socialLinks.github}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-[12px] border-2 border-[var(--ink)] bg-[var(--surface)] px-3.5 py-1.5 hard-shadow-sm hover:rotate-2 transition-transform flex items-center gap-1.5"
                    >
                      <GithubIcon className="w-3.5 h-3.5" />
                      GitHub
                    </a>
                  )}
                  {personal.socialLinks.leetcode && (
                    <a
                      href={personal.socialLinks.leetcode}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-[12px] border-2 border-[var(--ink)] bg-[var(--surface)] px-3.5 py-1.5 hard-shadow-sm hover:-rotate-2 transition-transform flex items-center gap-1.5"
                    >
                      <LeetCodeIcon className="w-3.5 h-3.5 text-amber-600" />
                      LeetCode
                    </a>
                  )}
                  {personal.resumeUrl && (
                    <a
                      href={personal.resumeUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-[12px] border-2 border-[var(--ink)] bg-[var(--surface-sun)] px-3.5 py-1.5 hard-shadow-sm hover:rotate-2 transition-transform flex items-center gap-1.5"
                    >
                      <FileText className="w-3.5 h-3.5 text-red-500" />
                      Resume
                    </a>
                  )}
                </div>

                <div className="mt-8 pt-6 border-t-2 border-dashed border-[var(--ink)]/30">
                  <a
                    href={`mailto:${personal.email}?subject=Project%20Inquiry%20from%20Portfolio`}
                    className="button-sketch button-sketch-primary w-full sm:w-auto px-6 py-2.5 text-base font-bold flex items-center justify-center gap-2"
                  >
                    <Mail className="w-4 h-4" />
                    Send Direct Email
                  </a>
                </div>
              </div>

              {/* Right Column: Quick Note Form */}
              <div className="rounded-[18px] border-2 border-[var(--ink)] bg-[var(--surface)] p-5 md:p-6 hard-shadow-sm">
                <p className="font-hand text-2xl font-bold text-[var(--ink)] mb-4">
                  Drop a quick message
                </p>

                {isSubmitted ? (
                  <div className="p-4 rounded-[14px] bg-emerald-100 border-2 border-emerald-600 text-emerald-900 flex items-center gap-3">
                    <CheckCircle2 className="w-6 h-6 text-emerald-600 flex-shrink-0" />
                    <div>
                      <p className="font-bold">Message received!</p>
                      <p className="text-xs">Thanks for reaching out, Anshuman will respond shortly.</p>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-3.5">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[var(--ink-soft)] mb-1">
                        Your Name
                      </label>
                      <input
                        type="text"
                        required
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        placeholder="Elon Musk"
                        className="w-full px-3 py-2 text-sm border-2 border-[var(--ink)] rounded-[12px] focus:outline-none focus:ring-2 focus:ring-[var(--accent-ink)] bg-white"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[var(--ink-soft)] mb-1">
                        Your Email
                      </label>
                      <input
                        type="email"
                        required
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        placeholder="elon@x.com"
                        className="w-full px-3 py-2 text-sm border-2 border-[var(--ink)] rounded-[12px] focus:outline-none focus:ring-2 focus:ring-[var(--accent-ink)] bg-white"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[var(--ink-soft)] mb-1">
                        Message
                      </label>
                      <textarea
                        rows={3}
                        required
                        value={formState.message}
                        onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                        placeholder="Hey Anshuman, we have an exciting role / project..."
                        className="w-full px-3 py-2 text-sm border-2 border-[var(--ink)] rounded-[12px] focus:outline-none focus:ring-2 focus:ring-[var(--accent-ink)] bg-white resize-none"
                      ></textarea>
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="button-sketch button-sketch-primary w-full py-2.5 text-sm font-bold flex items-center justify-center gap-2"
                    >
                      <Send className="w-4 h-4" />
                      {isSubmitting ? "Sending..." : "Send Message"}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
