"use client";

import React, { useState, useEffect, useRef } from "react";
import { useWorkspaceStore } from "@/stores/workspace-store";
import { useFinderStore } from "@/stores/finder-store";
import { AppID, FinderSection } from "@/types";
import { Compass, Keyboard, Settings, Code, FileText, Mail } from "lucide-react";

interface PaletteAction {
  label: string;
  desc: string;
  appId: AppID;
  section?: FinderSection;
  icon: React.ComponentType<{ className?: string }>;
}

export const CommandPalette: React.FC = () => {
  const { commandPaletteOpen, setCommandPaletteOpen, openApp } = useWorkspaceStore();
  const setActiveSection = useFinderStore((state) => state.setActiveSection);

  const [query, setQuery] = useState("");
  const [selectedIdx, setSelectedIdx] = useState(0);
  const overlayRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const actions: PaletteAction[] = [
    { label: "Open Finder Hub", desc: "Browse portfolio recents, education, experience and details", appId: "finder", icon: Compass },
    { label: "View CV Resume", desc: "Show curriculum vitae timeline and download pdf resume", appId: "finder", section: "resume", icon: FileText },
    { label: "Open Projects Studio", desc: "Browse featured code repos and deployment apps", appId: "projects", icon: Code },
    { label: "Configure System Settings", desc: "Customize appearance themes, wallpapers and status", appId: "settings", icon: Settings },
    { label: "Contact Shaurya Tiwari", desc: "Compose email message and copy direct networks links", appId: "mail", icon: Mail },
  ];

  const filteredActions = actions.filter(
    (act) =>
      act.label.toLowerCase().includes(query.toLowerCase()) ||
      act.desc.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    if (commandPaletteOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    // eslint-disable-next-line react-hooks/set-state-in-effect
      setQuery("");
      setSelectedIdx(0);
    }
  }, [commandPaletteOpen]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIdx((prev) => (prev < filteredActions.length - 1 ? prev + 1 : prev));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIdx((prev) => (prev > 0 ? prev - 1 : 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (filteredActions[selectedIdx]) {
        triggerAction(filteredActions[selectedIdx]);
      }
    }
  };

  const triggerAction = (action: PaletteAction) => {
    if (action.section) {
      setActiveSection(action.section);
    }
    openApp(action.appId);
    setCommandPaletteOpen(false);
  };

  const handleClickOutside = (e: React.MouseEvent) => {
    if (overlayRef.current && !overlayRef.current.contains(e.target as Node)) {
      setCommandPaletteOpen(false);
    }
  };

  if (!commandPaletteOpen) return null;

  return (
    <div
      onClick={handleClickOutside}
      className="fixed inset-0 bg-black/45 backdrop-blur-sm z-[70] flex justify-center pt-28 px-4 select-none pointer-events-auto"
    >
      <div
        ref={overlayRef}
        className="w-full max-w-lg bg-neutral-900/90 text-white border border-neutral-800 shadow-2xl rounded-2xl p-3 h-fit flex flex-col gap-2 animate-in fade-in zoom-in-95 duration-150"
      >
        {/* Search Bar Input */}
        <div className="relative flex items-center border-b border-neutral-800 pb-2.5">
          <Keyboard className="absolute left-2.5 w-4 h-4 opacity-55 text-indigo-400" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Command Palette..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            className="w-full pl-9 pr-4 py-1 bg-transparent text-sm outline-none border-none focus:ring-0 text-white font-semibold"
          />
        </div>

        {/* Action Options List */}
        {filteredActions.length > 0 ? (
          <div className="flex flex-col gap-0.5 mt-1">
            {filteredActions.map((act, idx) => {
              const Icon = act.icon;
              const isSelected = selectedIdx === idx;
              return (
                <div
                  key={idx}
                  onClick={() => triggerAction(act)}
                  className={`px-3 py-2 rounded-lg cursor-pointer flex items-center justify-between transition-colors ${
                    isSelected
                      ? "bg-indigo-600 text-white font-bold"
                      : "hover:bg-neutral-800/60 text-neutral-300"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-4 h-4 opacity-75 text-indigo-400 shrink-0" />
                    <div>
                      <div className="text-xs">{act.label}</div>
                      <div className={`text-[9px] mt-0.5 opacity-70 ${isSelected ? "text-indigo-200" : "text-neutral-500"}`}>
                        {act.desc}
                      </div>
                    </div>
                  </div>
                  <span className="text-[9px] opacity-40 font-mono">CMD</span>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="py-8 text-center text-neutral-500 font-semibold mt-1">
            No Command Matches Found
          </div>
        )}
      </div>
    </div>
  );
};
export default CommandPalette;
