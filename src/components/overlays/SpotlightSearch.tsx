"use client";

import React, { useState, useEffect, useRef } from "react";
import { useWorkspaceStore } from "@/stores/workspace-store";
import { useFinderStore } from "@/stores/finder-store";
import { AppID, FinderSection } from "@/types";
import { Search, Code, FileText, Image as ImageIcon, GraduationCap, Settings, Compass, HelpCircle } from "lucide-react";

interface SearchResult {
  title: string;
  category: string;
  appId: AppID;
  section?: FinderSection;
  icon: React.ComponentType<{ className?: string }>;
}

export const SpotlightSearch: React.FC = () => {
  const { spotlightOpen, setSpotlightOpen, openApp } = useWorkspaceStore();
  const setActiveSection = useFinderStore((state) => state.setActiveSection);

  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [selectedIdx, setSelectedIdx] = useState(0);
  
  const overlayRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Search items database
  const searchPool: SearchResult[] = [
    { title: "About Shaurya Tiwari", category: "Bio Details", appId: "finder", section: "about", icon: HelpCircle },
    { title: "View CV Resume", category: "Documents", appId: "finder", section: "resume", icon: FileText },
    { title: "Skills Competencies", category: "Technical skills", appId: "finder", section: "skills", icon: Code },
    { title: "Education Credentials", category: "Education", appId: "finder", section: "education", icon: GraduationCap },
    { title: "System Settings Panel", category: "System Settings", appId: "settings", icon: Settings },
    { title: "Wallpaper Settings", category: "System Settings", appId: "settings", icon: ImageIcon },
    { title: "Browse GitHub Repositories", category: "Web Browser", appId: "github", icon: Compass },
    { title: "Browse LinkedIn Network", category: "Web Browser", appId: "linkedin", icon: Compass },
    { title: "IT-UTSAV Technical Festival", category: "Software Projects", appId: "projects", icon: Code },
    { title: "VaultX Password Manager", category: "Software Projects", appId: "projects", icon: Code },
    { title: "Bed Management Health Platform", category: "Software Projects", appId: "projects", icon: Code },
    { title: "Photo Library Albums", category: "Photos", appId: "photos", icon: ImageIcon }
  ];

  // Dynamic filter
  useEffect(() => {
    if (!query.trim()) {
    // eslint-disable-next-line react-hooks/set-state-in-effect
      setResults(searchPool.slice(0, 5)); // default top results
      setSelectedIdx(0);
      return;
    }
    const filtered = searchPool.filter(
      (item) =>
        item.title.toLowerCase().includes(query.toLowerCase()) ||
        item.category.toLowerCase().includes(query.toLowerCase())
    );
    setResults(filtered);
    setSelectedIdx(0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query]);

  // Focus input on mount
  useEffect(() => {
    if (spotlightOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    // eslint-disable-next-line react-hooks/set-state-in-effect
      setQuery("");
    }
  }, [spotlightOpen]);

  // Keyboard navigation inside search results
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIdx((prev) => (prev < results.length - 1 ? prev + 1 : prev));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIdx((prev) => (prev > 0 ? prev - 1 : 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (results[selectedIdx]) {
        triggerSelect(results[selectedIdx]);
      }
    }
  };

  const triggerSelect = (item: SearchResult) => {
    if (item.section) {
      setActiveSection(item.section);
    }
    openApp(item.appId);
    setSpotlightOpen(false);
  };

  const handleClickOutside = (e: React.MouseEvent) => {
    if (overlayRef.current && !overlayRef.current.contains(e.target as Node)) {
      setSpotlightOpen(false);
    }
  };

  if (!spotlightOpen) return null;

  return (
    <div
      onClick={handleClickOutside}
      className="fixed inset-0 bg-black/45 backdrop-blur-sm z-[70] flex justify-center pt-28 px-4 select-none pointer-events-auto"
    >
      <div
        ref={overlayRef}
        className="w-full max-w-lg bg-white/70 dark:bg-[#1a1a24]/80 backdrop-blur-2xl border border-neutral-200 dark:border-neutral-800 shadow-2xl rounded-2xl p-3 h-fit flex flex-col gap-2 animate-in fade-in zoom-in-95 duration-150"
      >
        {/* Search Bar Input */}
        <div className="relative flex items-center bg-transparent border-b border-neutral-200 dark:border-neutral-800/40 pb-2.5">
          <Search className="absolute left-2.5 w-4 h-4 opacity-55" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Spotlight Search..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            className="w-full pl-9 pr-4 py-1 bg-transparent text-sm outline-none border-none focus:ring-0 text-neutral-800 dark:text-neutral-200 font-semibold"
          />
        </div>

        {/* Results Panel */}
        {results.length > 0 ? (
          <div className="flex flex-col gap-0.5 mt-1 max-h-64 overflow-y-auto">
            {results.map((item, idx) => {
              const Icon = item.icon;
              const isSelected = selectedIdx === idx;
              return (
                <div
                  key={idx}
                  onClick={() => triggerSelect(item)}
                  className={`px-3 py-2 rounded-lg cursor-pointer flex items-center justify-between transition-colors ${
                    isSelected
                      ? "bg-indigo-600 text-white font-bold"
                      : "hover:bg-neutral-200/50 dark:hover:bg-neutral-800/30 text-neutral-800 dark:text-neutral-200"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-4 h-4 opacity-75 shrink-0" />
                    <span className="text-xs">{item.title}</span>
                  </div>
                  <span className={`text-[9px] uppercase tracking-wider font-bold opacity-60 ${
                    isSelected ? "text-indigo-200" : "text-neutral-500"
                  }`}>
                    {item.category}
                  </span>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="py-8 text-center text-neutral-400 font-semibold mt-1">
            No Spotlight Results Found
          </div>
        )}
      </div>
    </div>
  );
};
export default SpotlightSearch;
