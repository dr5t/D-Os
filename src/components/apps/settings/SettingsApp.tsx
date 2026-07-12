"use client";

import React, { useState } from "react";
import { useWorkspaceStore } from "@/stores/workspace-store";
import { DLogo } from "../../boot/DLogo";
import { 
  User, Palette, Image as ImageIcon, Cpu, Network, Info, Check, 
  ExternalLink, Sun, Moon, ToggleLeft, ToggleRight
} from "lucide-react";
import { SYSTEM_DETAILS, SOCIALS } from "@/data/portfolio-data";

export const SettingsApp: React.FC = () => {
  const { 
    theme, setTheme, wallpaper, setWallpaper, settings, 
    toggleAvailableForWork, toggleOpenForCollab 
  } = useWorkspaceStore();

  const [activeTab, setActiveTab] = useState<"did" | "appearance" | "wallpaper" | "activity" | "network" | "about">("did");

  const wallpaperPresets = [
    { key: "joker", label: "Joker Theme (Default)", desc: "Skeuomorphic Joaquin Phoenix Joker artwork" },
    { key: "coding", label: "Coding Setup", desc: "Dark matrix coding terminal vibe" },
    { key: "gaming", label: "Gaming Setup", desc: "Crimson neon gaming lights gradient" },
    { key: "college", label: "College Setup", desc: "Classic blue academy workspace" },
    { key: "minimal", label: "Minimal setup", desc: "Simple clean deep workspace" },
    { key: "dynamic", label: "Dynamic Mesh", desc: "Transitions automatically based on theme" }
  ];

  const skillMetrics = [
    { name: "Frontend Development", pct: 90, color: "bg-indigo-500" },
    { name: "Backend Engineering", pct: 85, color: "bg-purple-500" },
    { name: "Data Structures & Algorithms", pct: 80, color: "bg-emerald-500" },
    { name: "Community & Marketing", pct: 75, color: "bg-pink-500" },
    { name: "Leadership & Advocacy", pct: 88, color: "bg-amber-500" }
  ];

  return (
    <div className="w-full h-full flex text-neutral-800 dark:text-neutral-200 text-xs select-none bg-neutral-100 dark:bg-[#0f0f13]">
      {/* Settings Navigation Sidebar */}
      <div className="w-44 bg-neutral-200/30 dark:bg-neutral-950/20 border-r border-neutral-300/30 dark:border-neutral-800/35 p-3 flex flex-col gap-4 shrink-0">
        <div>
          <div className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider px-2 mb-1">
            System Settings
          </div>
          <div className="flex flex-col gap-0.5">
            <button
              onClick={() => setActiveTab("did")}
              className={`w-full text-left px-2.5 py-1.5 rounded-lg flex items-center gap-2 cursor-pointer transition-colors ${
                activeTab === "did" ? "bg-indigo-600 text-white font-bold" : "hover:bg-neutral-200/70 dark:hover:bg-neutral-800/30"
              }`}
            >
              <User className="w-3.5 h-3.5" />
              <span>Dr-D ID</span>
            </button>
            
            <button
              onClick={() => setActiveTab("appearance")}
              className={`w-full text-left px-2.5 py-1.5 rounded-lg flex items-center gap-2 cursor-pointer transition-colors ${
                activeTab === "appearance" ? "bg-indigo-600 text-white font-bold" : "hover:bg-neutral-200/70 dark:hover:bg-neutral-800/30"
              }`}
            >
              <Palette className="w-3.5 h-3.5" />
              <span>Appearance</span>
            </button>

            <button
              onClick={() => setActiveTab("wallpaper")}
              className={`w-full text-left px-2.5 py-1.5 rounded-lg flex items-center gap-2 cursor-pointer transition-colors ${
                activeTab === "wallpaper" ? "bg-indigo-600 text-white font-bold" : "hover:bg-neutral-200/70 dark:hover:bg-neutral-800/30"
              }`}
            >
              <ImageIcon className="w-3.5 h-3.5" />
              <span>Wallpapers</span>
            </button>

            <button
              onClick={() => setActiveTab("activity")}
              className={`w-full text-left px-2.5 py-1.5 rounded-lg flex items-center gap-2 cursor-pointer transition-colors ${
                activeTab === "activity" ? "bg-indigo-600 text-white font-bold" : "hover:bg-neutral-200/70 dark:hover:bg-neutral-800/30"
              }`}
            >
              <Cpu className="w-3.5 h-3.5" />
              <span>Activity Monitor</span>
            </button>

            <button
              onClick={() => setActiveTab("network")}
              className={`w-full text-left px-2.5 py-1.5 rounded-lg flex items-center gap-2 cursor-pointer transition-colors ${
                activeTab === "network" ? "bg-indigo-600 text-white font-bold" : "hover:bg-neutral-200/70 dark:hover:bg-neutral-800/30"
              }`}
            >
              <Network className="w-3.5 h-3.5" />
              <span>Network Status</span>
            </button>

            <button
              onClick={() => setActiveTab("about")}
              className={`w-full text-left px-2.5 py-1.5 rounded-lg flex items-center gap-2 cursor-pointer transition-colors ${
                activeTab === "about" ? "bg-indigo-600 text-white font-bold" : "hover:bg-neutral-200/70 dark:hover:bg-neutral-800/30"
              }`}
            >
              <Info className="w-3.5 h-3.5" />
              <span>About System</span>
            </button>
          </div>
        </div>
      </div>

      {/* Settings Panel Content Detail */}
      <div className="flex-1 bg-white dark:bg-[#0a0a0d] p-6 overflow-y-auto select-text">
        {activeTab === "did" && (
          /* Profile / D-ID card info */
          <div className="flex flex-col gap-6 max-w-md">
            <div className="flex items-center gap-4 bg-neutral-200/40 dark:bg-neutral-800/30 p-5 rounded-2xl border border-neutral-200/50 dark:border-neutral-800/50">
              <div className="w-14 h-14 rounded-full bg-indigo-600 flex items-center justify-center border-2 border-white text-white">
                <DLogo size={24} className="text-white opacity-85" />
              </div>
              <div>
                <h3 className="text-base font-bold tracking-tight">Shaurya Tiwari</h3>
                <p className="text-[10px] text-indigo-500 font-semibold mt-0.5">Gemini Campus Lead • Lead AWS Builder</p>
                <p className="text-[10px] opacity-75 mt-1">{SOCIALS.email}</p>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <h4 className="text-[10px] uppercase font-bold text-neutral-400 select-none">Quick Portal links</h4>
              <div className="grid grid-cols-2 gap-2">
                <a
                  href={SOCIALS.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 bg-neutral-200/30 dark:bg-neutral-800/20 border border-neutral-200/40 dark:border-neutral-800/35 rounded-xl flex items-center justify-between hover:bg-indigo-600/10 cursor-pointer font-semibold text-xs"
                >
                  <span>LinkedIn Network</span>
                  <ExternalLink className="w-3.5 h-3.5 text-neutral-400" />
                </a>
                <a
                  href={SOCIALS.github}
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 bg-neutral-200/30 dark:bg-neutral-800/20 border border-neutral-200/40 dark:border-neutral-800/35 rounded-xl flex items-center justify-between hover:bg-indigo-600/10 cursor-pointer font-semibold text-xs"
                >
                  <span>GitHub Repos</span>
                  <ExternalLink className="w-3.5 h-3.5 text-neutral-400" />
                </a>
              </div>
            </div>
          </div>
        )}

        {activeTab === "appearance" && (
          /* Theme selections switcher */
          <div className="flex flex-col gap-5 max-w-sm">
            <h3 className="font-bold text-sm select-none">Theme Preferences</h3>
            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={() => setTheme("light")}
                className={`p-4 bg-neutral-200/30 dark:bg-neutral-800/20 border rounded-2xl flex flex-col items-center gap-3 cursor-pointer transition-all ${
                  theme === "light"
                    ? "border-indigo-600 shadow-[0_0_10px_rgba(99,102,241,0.15)] font-bold"
                    : "border-neutral-200/50 dark:border-neutral-800/55 hover:bg-neutral-200/60 dark:hover:bg-neutral-800/30"
                }`}
              >
                <div className="p-3 bg-amber-500/15 text-amber-500 rounded-full border border-amber-500/20">
                  <Sun className="w-6 h-6" />
                </div>
                <span>Light Theme</span>
              </button>

              <button
                onClick={() => setTheme("dark")}
                className={`p-4 bg-neutral-200/30 dark:bg-neutral-800/20 border rounded-2xl flex flex-col items-center gap-3 cursor-pointer transition-all ${
                  theme === "dark"
                    ? "border-indigo-600 shadow-[0_0_10px_rgba(99,102,241,0.15)] font-bold"
                    : "border-neutral-200/50 dark:border-neutral-800/55 hover:bg-neutral-200/60 dark:hover:bg-neutral-800/30"
                }`}
              >
                <div className="p-3 bg-indigo-500/15 text-indigo-500 rounded-full border border-indigo-500/20">
                  <Moon className="w-6 h-6" />
                </div>
                <span>Dark Theme</span>
              </button>
            </div>
          </div>
        )}

        {activeTab === "wallpaper" && (
          /* Wallpaper picker */
          <div className="flex flex-col gap-4">
            <h3 className="font-bold text-sm select-none mb-2">Wallpaper Presets</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {wallpaperPresets.map((wall) => {
                const isActive = wallpaper === wall.key;
                return (
                  <div
                    key={wall.key}
                    onClick={() => setWallpaper(wall.key)}
                    className={`p-3 bg-neutral-200/30 dark:bg-neutral-800/20 border rounded-xl flex items-center justify-between cursor-pointer transition-all ${
                      isActive
                        ? "border-indigo-600 font-bold"
                        : "border-neutral-200/50 dark:border-neutral-800/55 hover:bg-neutral-200/50 dark:hover:bg-neutral-800/30"
                    }`}
                  >
                    <div>
                      <h4 className="font-bold text-xs">{wall.label}</h4>
                      <p className="text-[10px] text-neutral-500 dark:text-neutral-400 mt-1">
                        {wall.desc}
                      </p>
                    </div>
                    {isActive && <Check className="w-4 h-4 text-indigo-500 shrink-0" />}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {activeTab === "activity" && (
          /* Skill percentages progress */
          <div className="flex flex-col gap-5 max-w-md">
            <h3 className="font-bold text-sm select-none">Workspace Resource Allocation</h3>
            <div className="flex flex-col gap-4">
              {skillMetrics.map((skill) => (
                <div key={skill.name} className="flex flex-col gap-1.5">
                  <div className="flex justify-between items-center text-xs font-bold">
                    <span>{skill.name}</span>
                    <span className="opacity-80 tabular-nums">{skill.pct}% allocated</span>
                  </div>
                  <div className="w-full h-2.5 bg-neutral-200 dark:bg-neutral-800 rounded-full overflow-hidden">
                    <div
                      style={{ width: `${skill.pct}%` }}
                      className={`h-full ${skill.color} rounded-full`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "network" && (
          /* Switchers for collab / work availability */
          <div className="flex flex-col gap-5 max-w-sm select-none">
            <h3 className="font-bold text-sm">Deployment & Network status</h3>
            <div className="flex flex-col gap-3">
              {/* Available for work */}
              <div className="flex items-center justify-between p-3.5 bg-neutral-200/30 dark:bg-neutral-800/20 border border-neutral-200/50 dark:border-neutral-800/55 rounded-2xl">
                <div>
                  <h4 className="font-bold text-xs">Available for recruitment</h4>
                  <p className="text-[10px] text-neutral-500 dark:text-neutral-400 mt-0.5">
                    Currently open to full-time roles or internship offers.
                  </p>
                </div>
                <button onClick={toggleAvailableForWork} className="cursor-pointer text-indigo-600">
                  {settings.availableForWork ? (
                    <ToggleRight className="w-8 h-8 text-indigo-500" />
                  ) : (
                    <ToggleLeft className="w-8 h-8 text-neutral-400" />
                  )}
                </button>
              </div>

              {/* Open for collaboration */}
              <div className="flex items-center justify-between p-3.5 bg-neutral-200/30 dark:bg-neutral-800/20 border border-neutral-200/50 dark:border-neutral-800/55 rounded-2xl">
                <div>
                  <h4 className="font-bold text-xs">Open for collaborations</h4>
                  <p className="text-[10px] text-neutral-500 dark:text-neutral-400 mt-0.5">
                    Open to building hackathon systems, open source packages or startup MVPs.
                  </p>
                </div>
                <button onClick={toggleOpenForCollab} className="cursor-pointer text-indigo-600">
                  {settings.openForCollab ? (
                    <ToggleRight className="w-8 h-8 text-indigo-500" />
                  ) : (
                    <ToggleLeft className="w-8 h-8 text-neutral-400" />
                  )}
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === "about" && (
          /* System version details */
          <div className="flex flex-col gap-5 max-w-md select-none">
            <div className="flex flex-col items-center text-center gap-2 border-b border-neutral-200 dark:border-neutral-800/45 pb-5">
              <DLogo size={60} />
              <h3 className="font-bold text-sm mt-2">Dr-D OS Workspace</h3>
              <p className="text-[10px] opacity-60">Version {SYSTEM_DETAILS.version} (Build {SYSTEM_DETAILS.build})</p>
            </div>
            
            <div className="flex flex-col gap-2.5">
              <h4 className="text-[10px] uppercase font-bold text-neutral-400">Technology Stack</h4>
              <div className="flex flex-wrap gap-2">
                {SYSTEM_DETAILS.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded bg-neutral-200 dark:bg-neutral-800 border border-neutral-200/30 dark:border-neutral-800/30 font-semibold"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
export default SettingsApp;
