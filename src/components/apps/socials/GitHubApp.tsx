"use client";

import React from "react";
import { SOCIALS } from "@/data/portfolio-data";
import { Star, GitFork, BookOpen, ExternalLink, Calendar } from "lucide-react";
import { GithubIcon } from "@/components/icons/BrandIcons";

export const GitHubApp: React.FC = () => {
  const repos = [
    { name: "AgileSpace-Project-management-tool", stars: 12, forks: 4, lang: "TypeScript", desc: "Productivity board with drag kanban, analytics dashboards, team collabs." },
    { name: "VaultX", stars: 22, forks: 6, lang: "JavaScript", desc: "Local-first zero-knowledge password vault utilizing AES-GCM encryption." },
    { name: "IT-UTSAV", stars: 15, forks: 3, lang: "TypeScript", desc: "Official landing sequence portal for annual technical college festival." },
    { name: "Vibe--Social", stars: 9, forks: 2, lang: "React Native", desc: "Vibrant social media app with real-time comments, uploads, and feeds." }
  ];

  // Generate a mock 52-week contribution chart grid (days x weeks)
  // 7 rows x 25 columns to fit nicely in a window
  const gridRows = 7;
  const gridCols = 35;
  const contribLevels = [0, 1, 2, 3, 2, 1, 0, 0, 1, 3, 4, 2, 1, 0, 1, 2, 3, 4, 3, 2, 1, 0, 0, 1, 2, 3, 2, 1];

  const getContribColor = (idx: number) => {
    const level = contribLevels[idx % contribLevels.length];
    switch (level) {
      case 0: return "bg-neutral-100 dark:bg-neutral-900";
      case 1: return "bg-emerald-900/30 dark:bg-emerald-950";
      case 2: return "bg-emerald-700/60 dark:bg-emerald-800";
      case 3: return "bg-emerald-500 dark:bg-emerald-600";
      case 4: return "bg-emerald-300 dark:bg-emerald-400";
      default: return "bg-neutral-100 dark:bg-neutral-900";
    }
  };

  return (
    <div className="w-full h-full flex flex-col text-neutral-800 dark:text-neutral-200 text-xs select-none bg-neutral-100 dark:bg-[#0a0a0d]">
      
      {/* Header Profile Info Banner */}
      <div className="bg-neutral-900 text-white p-5 flex flex-col md:flex-row justify-between items-center gap-4 shrink-0 relative overflow-hidden">
        {/* Absolute mesh details */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(99,102,241,0.25),transparent_40%)]" />
        
        <div className="flex items-center gap-4 relative z-10">
          <div className="w-14 h-14 rounded-full bg-neutral-800 border-2 border-white/20 flex items-center justify-center font-bold text-xl select-none text-white shadow-md">
            <GithubIcon className="w-8 h-8" />
          </div>
          <div>
            <h3 className="text-base font-bold tracking-tight">Shaurya Tiwari</h3>
            <p className="text-[10px] text-indigo-400 font-semibold mt-0.5">@dr5t</p>
            <p className="text-[10px] opacity-75 mt-1">Full-stack Software Developer</p>
          </div>
        </div>

        <div className="flex gap-4 text-center relative z-10 select-all">
          <div>
            <div className="font-bold text-sm">34</div>
            <div className="text-[9px] opacity-60">Repositories</div>
          </div>
          <div>
            <div className="font-bold text-sm">240+</div>
            <div className="text-[9px] opacity-60">Contributions</div>
          </div>
          <div>
            <div className="font-bold text-sm">85</div>
            <div className="text-[9px] opacity-60">Stars</div>
          </div>
        </div>
      </div>

      {/* Repos list and contrib grid */}
      <div className="flex-1 overflow-auto p-5 flex flex-col gap-6">
        
        {/* Repos list */}
        <div className="flex flex-col gap-3">
          <h4 className="text-[10px] uppercase font-bold text-neutral-400 flex items-center gap-1.5">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Featured Repositories</span>
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {repos.map((repo, idx) => (
              <div
                key={idx}
                className="bg-white dark:bg-[#1a1a24] border border-neutral-200 dark:border-neutral-800 p-4 rounded-xl shadow-sm hover:border-indigo-500/25 transition-colors flex flex-col justify-between gap-3"
              >
                <div>
                  <h5 className="font-bold text-xs text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer">
                    {repo.name}
                  </h5>
                  <p className="text-[10px] opacity-75 mt-1.5 leading-relaxed">{repo.desc}</p>
                </div>
                
                <div className="flex justify-between items-center text-[10px] opacity-80">
                  <div className="flex items-center gap-1">
                    <span className="w-2.5 h-2.5 rounded-full bg-indigo-500 shrink-0" />
                    <span>{repo.lang}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-0.5">
                      <Star className="w-3 h-3 text-amber-500" /> {repo.stars}
                    </span>
                    <span className="flex items-center gap-0.5">
                      <GitFork className="w-3 h-3" /> {repo.forks}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Contribution Graph widget */}
        <div className="flex flex-col gap-3">
          <h4 className="text-[10px] uppercase font-bold text-neutral-400 flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5" />
            <span>Contributions Activity</span>
          </h4>
          <div className="bg-white dark:bg-[#1a1a24] border border-neutral-200 dark:border-neutral-800 p-4 rounded-xl shadow-sm flex flex-col gap-3 overflow-x-auto">
            {/* Grid display */}
            <div className="flex gap-[3px]">
              {Array.from({ length: gridCols }).map((_, colIdx) => (
                <div key={colIdx} className="flex flex-col gap-[3px]">
                  {Array.from({ length: gridRows }).map((_, rowIdx) => {
                    const blockIdx = colIdx * gridRows + rowIdx;
                    return (
                      <div
                        key={rowIdx}
                        className={`w-[10px] h-[10px] rounded-[2px] ${getContribColor(blockIdx)}`}
                        title="Mock commit contribution count"
                      />
                    );
                  })}
                </div>
              ))}
            </div>
            
            {/* Legend indicators */}
            <div className="flex justify-between items-center text-[9px] opacity-60 px-1 select-none">
              <span>Learn more about code deployments</span>
              <div className="flex items-center gap-1">
                <span>Less</span>
                <div className="w-2.5 h-2.5 rounded-[2px] bg-neutral-100 dark:bg-neutral-900" />
                <div className="w-2.5 h-2.5 rounded-[2px] bg-emerald-950" />
                <div className="w-2.5 h-2.5 rounded-[2px] bg-emerald-800" />
                <div className="w-2.5 h-2.5 rounded-[2px] bg-emerald-600" />
                <div className="w-2.5 h-2.5 rounded-[2px] bg-emerald-400" />
                <span>More</span>
              </div>
            </div>
          </div>
        </div>

        {/* Action Button */}
        <div className="pt-2 select-none">
          <a
            href={SOCIALS.github}
            target="_blank"
            rel="noreferrer"
            className="py-2.5 px-4 bg-neutral-850 dark:bg-neutral-800 hover:brightness-110 text-white font-bold rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer max-w-xs"
          >
            <span>Open GitHub Profile</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

      </div>
    </div>
  );
};
export default GitHubApp;
