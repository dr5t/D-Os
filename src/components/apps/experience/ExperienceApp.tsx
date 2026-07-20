import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { EXPERIENCE } from "@/data/portfolio-data";
import { useWorkspaceStore } from "@/stores/workspace-store";
import { Briefcase, Calendar, CheckCircle2 } from "lucide-react";

export const ExperienceApp = () => {
  const { closeApp, maximizeApp, minimizeApp } = useWorkspaceStore();
  const [selectedId, setSelectedId] = useState(0);

  const selectedExp = EXPERIENCE[selectedId];

  return (
    <div className="flex h-full w-full bg-white dark:bg-[#1e1e1e] text-neutral-900 dark:text-neutral-100 font-sans overflow-hidden select-none border border-neutral-300 dark:border-[#3c3c3c] rounded-lg shadow-2xl">
      {/* Titlebar */}
      <div className="absolute top-0 left-0 right-0 h-12 flex items-center px-4 drag-handle z-10 border-b border-neutral-200 dark:border-[#3c3c3c] bg-neutral-100/80 dark:bg-[#252526]/80 backdrop-blur-md">
        <div className="flex gap-2 mr-4">
          <button onClick={() => closeApp("experience")} className="w-3 h-3 rounded-full bg-red-500 hover:bg-red-600 border border-black/10 flex items-center justify-center group"><span className="hidden group-hover:block text-black/50 text-[8px] leading-none select-none">✕</span></button>
          <button onClick={() => minimizeApp("experience")} className="w-3 h-3 rounded-full bg-yellow-500 hover:bg-yellow-600 border border-black/10 flex items-center justify-center group"><span className="hidden group-hover:block text-black/50 text-[8px] leading-none select-none">−</span></button>
          <button onClick={() => maximizeApp("experience")} className="w-3 h-3 rounded-full bg-green-500 hover:bg-green-600 border border-black/10 flex items-center justify-center group"><span className="hidden group-hover:block text-black/50 text-[8px] leading-none select-none">⤢</span></button>
        </div>
        <div className="flex-1 flex justify-center items-center pointer-events-none">
          <span className="font-semibold text-[13px] text-neutral-700 dark:text-neutral-300 flex items-center gap-2">
            <Briefcase size={14} className="text-blue-500" />
            Experience
          </span>
        </div>
      </div>

      {/* Main Content Split View */}
      <div className="flex w-full pt-12 h-full">
        {/* Sidebar */}
        <div className="w-72 border-r border-neutral-200 dark:border-[#3c3c3c] bg-neutral-50 dark:bg-[#252526] overflow-y-auto">
          <div className="p-4">
            <h2 className="text-xs font-bold text-neutral-500 uppercase tracking-wider mb-3 px-2">Work History</h2>
            <div className="space-y-1">
              {EXPERIENCE.map((exp, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedId(idx)}
                  className={`w-full text-left p-3 rounded-xl transition-all duration-200 ${
                    selectedId === idx 
                      ? "bg-blue-500 text-white shadow-md shadow-blue-500/20" 
                      : "hover:bg-neutral-200 dark:hover:bg-[#2d2d2d] text-neutral-700 dark:text-neutral-300"
                  }`}
                >
                  <h3 className={`font-semibold text-sm truncate ${selectedId === idx ? "text-white" : "text-neutral-900 dark:text-neutral-100"}`}>{exp.title}</h3>
                  <p className={`text-xs mt-1 truncate ${selectedId === idx ? "text-blue-100" : "text-neutral-500 dark:text-neutral-400"}`}>{exp.company}</p>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 bg-white dark:bg-[#1e1e1e] overflow-y-auto p-8 lg:p-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedId}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="max-w-3xl mx-auto"
            >
              {selectedExp && (
                <div className="space-y-8">
                  <div className="flex items-start gap-6">
                    {selectedExp.icon && (
                      <div className="w-16 h-16 rounded-2xl bg-neutral-100 dark:bg-[#252526] flex items-center justify-center p-3 border border-neutral-200 dark:border-[#3c3c3c] shrink-0">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img 
                          src={selectedExp.icon} 
                          alt={selectedExp.company} 
                          className="max-w-full max-h-full object-contain"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-building-2"><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/></svg>'
                          }}
                        />
                      </div>
                    )}
                    <div>
                      <h1 className="text-3xl font-bold text-neutral-900 dark:text-white mb-2">{selectedExp.title}</h1>
                      <div className="flex flex-wrap items-center gap-4 text-sm font-medium text-blue-600 dark:text-blue-400">
                        <span className="flex items-center gap-1.5"><Briefcase size={16} /> {selectedExp.company}</span>
                        <span className="flex items-center gap-1.5 text-neutral-500"><Calendar size={16} /> {selectedExp.date}</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-neutral-200 dark:border-[#3c3c3c]">
                    <h3 className="text-sm font-bold text-neutral-900 dark:text-white uppercase tracking-wider mb-4 flex items-center gap-2">
                      <CheckCircle2 size={16} className="text-blue-500" />
                      Highlights
                    </h3>
                    <div className="prose prose-sm dark:prose-invert max-w-none">
                      <p className="text-neutral-700 dark:text-neutral-300 leading-relaxed text-[15px]">
                        {selectedExp.description}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
