import React from 'react';
import { useWorkspaceStore } from "@/stores/workspace-store";
import { X, Minus, Maximize2, FileText, CheckCircle2 } from "lucide-react";

export const StartHereApp = () => {
  const { closeApp, minimizeApp, maximizeApp, openApp } = useWorkspaceStore();

  return (
    <div className="flex h-full w-full flex-col bg-[#fdfdfd] dark:bg-[#1e1e1e] text-[#333333] dark:text-[#cccccc] font-sans overflow-hidden select-none">
      {/* Title Bar */}
      <div className="flex h-12 items-center justify-between bg-white dark:bg-[#2d2d2d] px-4 shrink-0 cursor-default border-b border-black/10 dark:border-white/10">
        <div className="flex items-center gap-[8px] group/tl shrink-0 w-[60px]">
          <button onClick={(e) => { e.stopPropagation(); closeApp("start-here"); }} className="w-3 h-3 rounded-full bg-[#ff5f57] border border-[#e0443e]/60 flex items-center justify-center shadow-sm">
            <X className="w-[6px] h-[6px] opacity-0 group-hover/tl:opacity-100 text-[#4d0000]" />
          </button>
          <button onClick={(e) => { e.stopPropagation(); minimizeApp("start-here"); }} className="w-3 h-3 rounded-full bg-[#febc2e] border border-[#dea123]/60 flex items-center justify-center shadow-sm">
            <Minus className="w-[6px] h-[6px] opacity-0 group-hover/tl:opacity-100 text-[#5a3d00]" />
          </button>
          <button onClick={(e) => { e.stopPropagation(); maximizeApp("start-here"); }} className="w-3 h-3 rounded-full bg-[#28c840] border border-[#1aab29]/60 flex items-center justify-center shadow-sm">
            <Maximize2 className="w-[6px] h-[6px] opacity-0 group-hover/tl:opacity-100 text-[#0a4d00]" />
          </button>
        </div>
        
        <div className="flex-1 text-center font-medium text-[13px] text-neutral-700 dark:text-neutral-300">
          ⭐ Start Here
        </div>
        <div className="w-[60px]" /> {/* Spacer */}
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <div className="w-[200px] bg-[#f5f5f5] dark:bg-[#252526] border-r border-black/5 dark:border-white/5 p-3 flex flex-col gap-1">
          <div className="text-[11px] font-semibold text-neutral-400 uppercase tracking-wider mb-2 px-2">Index</div>
          <div className="flex items-center gap-2 px-2 py-1.5 rounded-md bg-black/5 dark:bg-white/10 text-neutral-800 dark:text-white cursor-pointer">
            <FileText size={14} className="text-yellow-500" />
            <span className="text-[13px] font-medium truncate">Welcome</span>
          </div>
          <div className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-black/5 dark:hover:bg-white/5 text-neutral-600 dark:text-neutral-400 cursor-pointer transition-colors">
            <FileText size={14} className="text-yellow-500 opacity-70" />
            <span className="text-[13px] font-medium truncate">Quick Tour</span>
          </div>
        </div>

        {/* Editor Content */}
        <div className="flex-1 overflow-y-auto p-8 md:p-12 custom-scrollbar bg-white dark:bg-[#1e1e1e]">
          <div className="max-w-2xl mx-auto space-y-6">
            <h1 className="text-3xl font-bold text-neutral-900 dark:text-white mb-2">Welcome to Portfolio OS</h1>
            <p className="text-lg text-neutral-600 dark:text-neutral-400">
              This isn&apos;t just a website. It&apos;s a fully functional operating system built in the browser to showcase my skills as a developer and designer.
            </p>

            <hr className="border-neutral-200 dark:border-neutral-800 my-8" />

            <h2 className="text-xl font-semibold text-neutral-800 dark:text-neutral-200 mt-8 mb-4">Navigation Guide</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div 
                className="p-4 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-[#252526] hover:border-blue-500 dark:hover:border-blue-500 cursor-pointer transition-colors"
                onClick={() => openApp("finder")}
              >
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/icons/finder.png" alt="Finder" className="w-6 h-6 object-contain" />
                  </div>
                  <h3 className="font-semibold text-neutral-800 dark:text-neutral-200">Finder</h3>
                </div>
                <p className="text-[13px] text-neutral-600 dark:text-neutral-400">
                  Browse my resume, achievements, and experiences as if they were real files.
                </p>
              </div>

              <div 
                className="p-4 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-[#252526] hover:border-blue-500 dark:hover:border-blue-500 cursor-pointer transition-colors"
                onClick={() => openApp("developer-workspace")}
              >
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/icons/folder.png" alt="Workspace" className="w-6 h-6 object-contain" />
                  </div>
                  <h3 className="font-semibold text-neutral-800 dark:text-neutral-200">Developer Workspace</h3>
                </div>
                <p className="text-[13px] text-neutral-600 dark:text-neutral-400">
                  Dive deep into my projects with a familiar VS Code-like interface.
                </p>
              </div>
            </div>

            <h2 className="text-xl font-semibold text-neutral-800 dark:text-neutral-200 mt-10 mb-4">Core Principles</h2>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <CheckCircle2 size={18} className="text-green-500 mt-0.5 shrink-0" />
                <span className="text-neutral-600 dark:text-neutral-400">
                  <strong className="text-neutral-800 dark:text-neutral-200 font-medium">Design Excellence:</strong> Clean, minimalist aesthetics that prioritize content over noise.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 size={18} className="text-green-500 mt-0.5 shrink-0" />
                <span className="text-neutral-600 dark:text-neutral-400">
                  <strong className="text-neutral-800 dark:text-neutral-200 font-medium">Interactive Discovery:</strong> Finding information should feel like exploring a real machine.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 size={18} className="text-green-500 mt-0.5 shrink-0" />
                <span className="text-neutral-600 dark:text-neutral-400">
                  <strong className="text-neutral-800 dark:text-neutral-200 font-medium">Attention to Detail:</strong> From window management to custom animations, every pixel is intentional.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
