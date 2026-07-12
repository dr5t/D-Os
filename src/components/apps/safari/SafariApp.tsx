"use client";

import React, { useState } from "react";
import { ArrowLeft, ArrowRight, RotateCw, Shield, Compass, Search, Globe, Bookmark } from "lucide-react";

interface BookmarkItem {
  name: string;
  url: string;
  description: string;
}

export const SafariApp: React.FC = () => {
  const [urlInput, setUrlInput] = useState("https://github.com/dr5t");
  const [currentUrl, setCurrentUrl] = useState("https://github.com/dr5t");

  const bookmarks: BookmarkItem[] = [
    { name: "GitHub Profile", url: "https://github.com/dr5t", description: "Shaurya's code repositories and activities" },
    { name: "LinkedIn Profile", url: "https://www.linkedin.com/in/dr5t", description: "Shaurya's professional networking profile" },
    { name: "IT - UTSAV 4.0", url: "https://it-utsav.vercel.app/", description: "Futuristic technical festival portal" },
    { name: "VaultX Manager", url: "https://vaultx-69534.web.app/", description: "Zero-knowledge password manager" },
    { name: "Bed Management", url: "https://bed-mgmt.web.app/", description: "Hospital workspace analytics tracker" },
  ];

  const handleNavigate = (e: React.FormEvent) => {
    e.preventDefault();
    let formattedUrl = urlInput.trim();
    if (!formattedUrl.startsWith("http://") && !formattedUrl.startsWith("https://")) {
      formattedUrl = "https://" + formattedUrl;
    }
    setCurrentUrl(formattedUrl);
    setUrlInput(formattedUrl);
  };

  const handleBookmarkClick = (bookmark: BookmarkItem) => {
    setUrlInput(bookmark.url);
    setCurrentUrl(bookmark.url);
  };

  return (
    <div className="w-full h-full flex flex-col text-neutral-800 dark:text-neutral-200 text-xs select-none bg-neutral-100 dark:bg-[#0f0f13]">
      {/* Safari Top Bar Toolbar */}
      <div className="h-12 bg-neutral-200/50 dark:bg-neutral-900/60 border-b border-neutral-300/30 dark:border-neutral-800/40 flex items-center px-4 gap-3 justify-between shrink-0">
        
        {/* Navigation Buttons */}
        <div className="flex items-center gap-1.5">
          <button className="p-1 hover:bg-black/5 dark:hover:bg-white/10 rounded cursor-pointer opacity-40">
            <ArrowLeft className="w-3.5 h-3.5" />
          </button>
          <button className="p-1 hover:bg-black/5 dark:hover:bg-white/10 rounded cursor-pointer opacity-40">
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
          <button className="p-1 hover:bg-black/5 dark:hover:bg-white/10 rounded cursor-pointer">
            <RotateCw className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* URL Input Box */}
        <form onSubmit={handleNavigate} className="flex-1 max-w-lg relative flex items-center select-all">
          <Shield className="absolute left-3 w-3 h-3 text-emerald-500" />
          <input
            type="text"
            value={urlInput}
            onChange={(e) => setUrlInput(e.target.value)}
            className="w-full pl-8 pr-8 py-1.5 bg-neutral-300/45 dark:bg-neutral-800/40 border border-neutral-300/25 dark:border-neutral-700/20 rounded-lg outline-none text-center focus:text-left focus:pl-8 text-xs font-semibold"
          />
          <Globe className="absolute right-3 w-3 h-3 opacity-55" />
        </form>

        {/* App Indicator Logo */}
        <div className="flex items-center gap-1.5 opacity-60">
          <Compass className="w-4 h-4 text-blue-500" />
        </div>
      </div>

      {/* Safari Main Workspace Frame */}
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar bookmarks */}
        <div className="w-48 bg-neutral-200/30 dark:bg-neutral-950/20 border-r border-neutral-300/30 dark:border-neutral-800/35 p-3 flex flex-col gap-3 shrink-0">
          <div className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider px-1">
            Safari Bookmarks
          </div>
          <div className="flex flex-col gap-1.5">
            {bookmarks.map((bookmark) => (
              <button
                key={bookmark.name}
                onClick={() => handleBookmarkClick(bookmark)}
                className={`w-full text-left p-2 rounded-lg flex items-start gap-2.5 transition-colors cursor-pointer border ${
                  currentUrl === bookmark.url
                    ? "bg-indigo-600 border-indigo-500 text-white font-bold"
                    : "hover:bg-neutral-200/50 dark:hover:bg-neutral-800/30 border-transparent"
                }`}
              >
                <Bookmark className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                <div className="overflow-hidden">
                  <div className="truncate font-semibold">{bookmark.name}</div>
                  <div className={`text-[9px] truncate mt-0.5 opacity-70 ${
                    currentUrl === bookmark.url ? "text-indigo-100" : "text-neutral-500"
                  }`}>
                    {bookmark.description}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Content Pane */}
        <div className="flex-1 overflow-auto bg-white dark:bg-neutral-950 flex flex-col items-center justify-center p-6 text-center select-text">
          {/* Simulated Web View Frame */}
          <div className="flex flex-col items-center max-w-sm gap-4">
            <Globe className="w-12 h-12 text-indigo-500 opacity-80" />
            <h3 className="text-sm font-bold">Simulated Secure Browser</h3>
            <p className="text-xs opacity-75 leading-relaxed">
              Dr-D OS blocks loading live external URLs directly inside workspace iframes due to server security policies.
            </p>
            <div className="p-3 bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl w-full text-left font-mono text-[10px] leading-relaxed overflow-hidden">
              <span className="text-indigo-500 font-bold">GET</span> {currentUrl}<br />
              <span className="text-emerald-500 font-bold">STATUS</span> 200 OK<br />
              <span className="text-neutral-500">Click actions below to launch live site in a new browser tab.</span>
            </div>
            <a
              href={currentUrl}
              target="_blank"
              rel="noreferrer"
              className="py-2 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg transition-colors cursor-pointer flex items-center gap-1.5"
            >
              <span>Launch Live Site</span>
              <Search className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
export default SafariApp;
