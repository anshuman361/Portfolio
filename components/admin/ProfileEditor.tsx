"use client";

import React from "react";
import { usePortfolio } from "@/context/PortfolioContext";
import { Plus, Trash2, HelpCircle } from "lucide-react";

export default function ProfileEditor() {
  const { data, updateData } = usePortfolio();
  const { personal, heroChecklist } = data;

  const handlePersonalChange = (field: string, value: any) => {
    updateData((prev) => ({
      ...prev,
      personal: {
        ...prev.personal,
        [field]: value,
      },
    }));
  };

  const handleSocialChange = (field: string, value: string) => {
    updateData((prev) => ({
      ...prev,
      personal: {
        ...prev.personal,
        socialLinks: {
          ...prev.personal.socialLinks,
          [field]: value,
        },
      },
    }));
  };

  const handleAboutChange = (field: string, value: any) => {
    updateData((prev) => ({
      ...prev,
      personal: {
        ...prev.personal,
        aboutMe: {
          ...prev.personal.aboutMe,
          [field]: value,
        },
      },
    }));
  };

  const handleAboutCardChange = (index: number, field: "title" | "text", value: string) => {
    updateData((prev) => {
      const newCards = [...prev.personal.aboutMe.cards];
      newCards[index] = { ...newCards[index], [field]: value };
      return {
        ...prev,
        personal: {
          ...prev.personal,
          aboutMe: {
            ...prev.personal.aboutMe,
            cards: newCards,
          },
        },
      };
    });
  };

  // Hero checklist handlers
  const handleChecklistChange = (index: number, value: string) => {
    updateData((prev) => {
      const newList = [...prev.heroChecklist];
      newList[index] = value;
      return { ...prev, heroChecklist: newList };
    });
  };

  const addChecklistItem = () => {
    updateData((prev) => ({
      ...prev,
      heroChecklist: [...prev.heroChecklist, "New bullet point for what you bring to the table"],
    }));
  };

  const removeChecklistItem = (index: number) => {
    updateData((prev) => ({
      ...prev,
      heroChecklist: prev.heroChecklist.filter((_, i) => i !== index),
    }));
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      {/* Basic Profile Details */}
      <div className="border-[3px] border-[var(--ink)] bg-[var(--surface)] p-6 rounded-[18px] hard-shadow space-y-5">
        <h3 className="font-hand text-2xl font-bold text-[var(--ink)] flex items-center gap-2">
          👤 Identity &amp; Contact Info
        </h3>

        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[var(--ink-soft)] mb-1">
              Full Name
            </label>
            <input
              type="text"
              value={personal.name}
              onChange={(e) => handlePersonalChange("name", e.target.value)}
              className="w-full px-3 py-2 text-sm border-2 border-[var(--ink)] rounded-[12px] bg-white"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[var(--ink-soft)] mb-1">
              Display / Nickname (For Logo)
            </label>
            <input
              type="text"
              value={personal.nickname}
              onChange={(e) => handlePersonalChange("nickname", e.target.value)}
              className="w-full px-3 py-2 text-sm border-2 border-[var(--ink)] rounded-[12px] bg-white"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[var(--ink-soft)] mb-1">
              Role Title
            </label>
            <input
              type="text"
              value={personal.roleTitle}
              onChange={(e) => handlePersonalChange("roleTitle", e.target.value)}
              className="w-full px-3 py-2 text-sm border-2 border-[var(--ink)] rounded-[12px] bg-white"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[var(--ink-soft)] mb-1">
              Primary Email
            </label>
            <input
              type="email"
              value={personal.email}
              onChange={(e) => handlePersonalChange("email", e.target.value)}
              className="w-full px-3 py-2 text-sm border-2 border-[var(--ink)] rounded-[12px] bg-white"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[var(--ink-soft)] mb-1">
              Phone Number
            </label>
            <input
              type="text"
              value={personal.phone}
              onChange={(e) => handlePersonalChange("phone", e.target.value)}
              className="w-full px-3 py-2 text-sm border-2 border-[var(--ink)] rounded-[12px] bg-white"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[var(--ink-soft)] mb-1">
              Location
            </label>
            <input
              type="text"
              value={personal.location}
              onChange={(e) => handlePersonalChange("location", e.target.value)}
              className="w-full px-3 py-2 text-sm border-2 border-[var(--ink)] rounded-[12px] bg-white"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[var(--ink-soft)] mb-1">
              Meeting / Calendly Link
            </label>
            <input
              type="text"
              value={personal.meetingLink}
              onChange={(e) => handlePersonalChange("meetingLink", e.target.value)}
              className="w-full px-3 py-2 text-sm border-2 border-[var(--ink)] rounded-[12px] bg-white"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[var(--ink-soft)] mb-1">
              Resume URL / File
            </label>
            <input
              type="text"
              value={personal.resumeUrl}
              onChange={(e) => handlePersonalChange("resumeUrl", e.target.value)}
              className="w-full px-3 py-2 text-sm border-2 border-[var(--ink)] rounded-[12px] bg-white"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[var(--ink-soft)] mb-1">
              Avatar Image URL
            </label>
            <input
              type="text"
              value={personal.avatarUrl}
              onChange={(e) => handlePersonalChange("avatarUrl", e.target.value)}
              placeholder="e.g. /profile.png or https://..."
              className="w-full px-3 py-2 text-sm border-2 border-[var(--ink)] rounded-[12px] bg-white"
            />
          </div>
        </div>
      </div>

      {/* Hero Content Section */}
      <div className="border-[3px] border-[var(--ink)] bg-[var(--surface-sun)] p-6 rounded-[18px] hard-shadow space-y-5">
        <h3 className="font-hand text-2xl font-bold text-[var(--ink)] flex items-center gap-2">
          ✨ Hero Section Copy &amp; Badges
        </h3>

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[var(--ink-soft)] mb-1">
              Hero Top Tagline
            </label>
            <input
              type="text"
              value={personal.tagline}
              onChange={(e) => handlePersonalChange("tagline", e.target.value)}
              className="w-full px-3 py-2 text-sm border-2 border-[var(--ink)] rounded-[12px] bg-white font-medium"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[var(--ink-soft)] mb-1">
              Hero Main Headline (Large font)
            </label>
            <input
              type="text"
              value={personal.heroHeadline}
              onChange={(e) => handlePersonalChange("heroHeadline", e.target.value)}
              className="w-full px-3 py-2 text-sm border-2 border-[var(--ink)] rounded-[12px] bg-white font-bold"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[var(--ink-soft)] mb-1">
              Hero Subtitle / Description
            </label>
            <textarea
              rows={2}
              value={personal.heroSubtitle}
              onChange={(e) => handlePersonalChange("heroSubtitle", e.target.value)}
              className="w-full px-3 py-2 text-sm border-2 border-[var(--ink)] rounded-[12px] bg-white"
            ></textarea>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[var(--ink-soft)] mb-1">
                Hero Bottom Slogan Quote (Kalam font)
              </label>
              <input
                type="text"
                value={personal.heroQuote}
                onChange={(e) => handlePersonalChange("heroQuote", e.target.value)}
                className="w-full px-3 py-2 text-sm border-2 border-[var(--ink)] rounded-[12px] bg-white font-hand font-bold text-lg"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[var(--ink-soft)] mb-1">
                Availability Status Tag
              </label>
              <input
                type="text"
                value={personal.availabilityStatus}
                onChange={(e) => handlePersonalChange("availabilityStatus", e.target.value)}
                className="w-full px-3 py-2 text-sm border-2 border-[var(--ink)] rounded-[12px] bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[var(--ink-soft)] mb-1">
                Currently Open For (Target Role)
              </label>
              <input
                type="text"
                value={personal.openForRoles}
                onChange={(e) => handlePersonalChange("openForRoles", e.target.value)}
                className="w-full px-3 py-2 text-sm border-2 border-[var(--ink)] rounded-[12px] bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[var(--ink-soft)] mb-1">
                Secondary Role Line
              </label>
              <input
                type="text"
                value={personal.openForSecondary}
                onChange={(e) => handlePersonalChange("openForSecondary", e.target.value)}
                className="w-full px-3 py-2 text-sm border-2 border-[var(--ink)] rounded-[12px] bg-white"
              />
            </div>
          </div>
        </div>

        {/* Hero Checklist */}
        <div className="pt-4 border-t-2 border-dashed border-[var(--ink)]/40 space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold uppercase tracking-wider text-[var(--ink-soft)]">
              &quot;What I bring to the table&quot; Checklist Items
            </label>
            <button
              type="button"
              onClick={addChecklistItem}
              className="button-sketch button-sketch-secondary px-2.5 py-1 text-xs font-bold flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" />
              Add Bullet
            </button>
          </div>

          <div className="space-y-2">
            {heroChecklist.map((item, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <input
                  type="text"
                  value={item}
                  onChange={(e) => handleChecklistChange(idx, e.target.value)}
                  className="flex-1 px-3 py-1.5 text-sm border-2 border-[var(--ink)] rounded-[10px] bg-white"
                />
                <button
                  type="button"
                  onClick={() => removeChecklistItem(idx)}
                  className="p-2 border-2 border-[var(--ink)] rounded-[10px] bg-rose-100 text-rose-700 hover:bg-rose-200 transition"
                  aria-label="Remove item"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Social Links */}
      <div className="border-[3px] border-[var(--ink)] bg-[var(--surface-mint)] p-6 rounded-[18px] hard-shadow space-y-4">
        <h3 className="font-hand text-2xl font-bold text-[var(--ink)]">
          🌐 Social Profiles &amp; Links
        </h3>

        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[var(--ink-soft)] mb-1">
              LinkedIn URL
            </label>
            <input
              type="text"
              value={personal.socialLinks.linkedin}
              onChange={(e) => handleSocialChange("linkedin", e.target.value)}
              className="w-full px-3 py-2 text-sm border-2 border-[var(--ink)] rounded-[12px] bg-white"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[var(--ink-soft)] mb-1">
              GitHub URL
            </label>
            <input
              type="text"
              value={personal.socialLinks.github}
              onChange={(e) => handleSocialChange("github", e.target.value)}
              className="w-full px-3 py-2 text-sm border-2 border-[var(--ink)] rounded-[12px] bg-white"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[var(--ink-soft)] mb-1">
              LeetCode URL
            </label>
            <input
              type="text"
              value={personal.socialLinks.leetcode}
              onChange={(e) => handleSocialChange("leetcode", e.target.value)}
              className="w-full px-3 py-2 text-sm border-2 border-[var(--ink)] rounded-[12px] bg-white"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[var(--ink-soft)] mb-1">
              Twitter / X URL (Optional)
            </label>
            <input
              type="text"
              value={personal.socialLinks.twitter || ""}
              onChange={(e) => handleSocialChange("twitter", e.target.value)}
              className="w-full px-3 py-2 text-sm border-2 border-[var(--ink)] rounded-[12px] bg-white"
            />
          </div>
        </div>
      </div>

      {/* About Me Story & Value Cards */}
      <div className="border-[3px] border-[var(--ink)] bg-[var(--surface)] p-6 rounded-[18px] hard-shadow space-y-5">
        <h3 className="font-hand text-2xl font-bold text-[var(--ink)]">
          📖 About Me Section &amp; Core Values
        </h3>

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[var(--ink-soft)] mb-1">
              Short Intro (Header subtext)
            </label>
            <input
              type="text"
              value={personal.aboutMe.intro}
              onChange={(e) => handleAboutChange("intro", e.target.value)}
              className="w-full px-3 py-2 text-sm border-2 border-[var(--ink)] rounded-[12px] bg-white"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[var(--ink-soft)] mb-1">
              Main Builder Narrative
            </label>
            <textarea
              rows={3}
              value={personal.aboutMe.description}
              onChange={(e) => handleAboutChange("description", e.target.value)}
              className="w-full px-3 py-2 text-sm border-2 border-[var(--ink)] rounded-[12px] bg-white"
            ></textarea>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[var(--ink-soft)] mb-2">
              3 Core Value Cards
            </label>
            <div className="grid gap-4 md:grid-cols-3">
              {personal.aboutMe.cards.map((card, idx) => (
                <div key={idx} className="p-4 border-2 border-[var(--ink)] rounded-[14px] bg-[var(--paper-bg)] space-y-2">
                  <input
                    type="text"
                    value={card.title}
                    onChange={(e) => handleAboutCardChange(idx, "title", e.target.value)}
                    placeholder="Card Title"
                    className="w-full px-2 py-1 text-sm font-bold border border-[var(--ink)] rounded-[8px] bg-white"
                  />
                  <textarea
                    rows={3}
                    value={card.text}
                    onChange={(e) => handleAboutCardChange(idx, "text", e.target.value)}
                    placeholder="Card description text"
                    className="w-full px-2 py-1 text-xs border border-[var(--ink)] rounded-[8px] bg-white"
                  ></textarea>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
