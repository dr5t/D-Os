import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { EXPERIENCE } from "@/data/portfolio-data";
import { useWorkspaceStore } from "@/stores/workspace-store";
import { Briefcase, Calendar, CheckCircle2, ChevronRight, Layers, Target } from "lucide-react";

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
        <div className="w-72 border-r border-neutral-200 dark:border-[#3c3c3c] bg-neutral-50 dark:bg-[#252526] overflow-y-auto custom-scrollbar">
          <div className="p-4">
            <h2 className="text-xs font-bold text-neutral-500 uppercase tracking-wider mb-4 px-2 flex items-center gap-2">
              <Target size={14} />
              Career Timeline
            </h2>
            <div className="space-y-2 relative before:absolute before:inset-0 before:ml-[1.1rem] before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-neutral-300 dark:before:via-neutral-700 before:to-transparent">
              {EXPERIENCE.map((exp, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedId(idx)}
                  className={`relative w-full text-left p-3 pl-12 rounded-xl transition-all duration-200 group ${
                    selectedId === idx 
                      ? "bg-white dark:bg-[#333333] shadow-md border border-neutral-200 dark:border-neutral-700" 
                      : "hover:bg-neutral-200/50 dark:hover:bg-[#2d2d2d] text-neutral-700 dark:text-neutral-300 border border-transparent"
                  }`}
                >
                  {/* Timeline Dot */}
                  <div className={`absolute left-3.5 top-5 w-3 h-3 rounded-full border-2 bg-white dark:bg-[#252526] z-10 transition-colors ${
                    selectedId === idx ? "border-blue-500 shadow-[0_0_0_3px_rgba(59,130,246,0.2)]" : "border-neutral-400 dark:border-neutral-600 group-hover:border-blue-400"
                  }`} />
                  
                  <div className="flex items-center justify-between">
                    <h3 className={`font-semibold text-sm line-clamp-1 ${selectedId === idx ? "text-blue-600 dark:text-blue-400" : "text-neutral-900 dark:text-neutral-100"}`}>
                      {exp.title}
                    </h3>
                    <ChevronRight size={14} className={`shrink-0 transition-transform ${selectedId === idx ? "text-blue-500 translate-x-1" : "text-neutral-400 opacity-0 group-hover:opacity-100"}`} />
                  </div>
                  <p className={`text-xs mt-1 truncate ${selectedId === idx ? "text-neutral-600 dark:text-neutral-300" : "text-neutral-500 dark:text-neutral-400"}`}>
                    {exp.company}
                  </p>
                  <p className="text-[10px] font-medium text-neutral-400 dark:text-neutral-500 mt-1 uppercase tracking-wider">
                    {exp.date}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 bg-white dark:bg-[#1e1e1e] overflow-y-auto p-8 lg:p-12 custom-scrollbar">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedId}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="max-w-3xl mx-auto pb-12"
            >
              {selectedExp && (
                <div className="space-y-10">
                  {/* Header: Logo, Title, Company */}
                  <div className="flex flex-col md:flex-row items-start md:items-center gap-6 pb-8 border-b border-neutral-100 dark:border-neutral-800">
                    {selectedExp.icon && (
                      <div className="w-20 h-20 rounded-2xl bg-white dark:bg-[#2a2a2b] flex items-center justify-center p-3 border border-neutral-200 dark:border-neutral-700 shrink-0 shadow-sm">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img 
                          src={selectedExp.icon} 
                          alt={selectedExp.company} 
                          className="max-w-full max-h-full object-contain drop-shadow-sm"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="%23888" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/></svg>'
                          }}
                        />
                      </div>
                    )}
                    <div className="flex-1">
                      <h1 className="text-3xl lg:text-4xl font-extrabold text-neutral-900 dark:text-white mb-3 tracking-tight">
                        {selectedExp.title}
                      </h1>
                      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium">
                        <span className="flex items-center gap-2 text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20 px-3 py-1 rounded-full">
                          <Briefcase size={16} /> 
                          {selectedExp.company}
                        </span>
                        <span className="flex items-center gap-2 text-neutral-500 dark:text-neutral-400 bg-neutral-100 dark:bg-neutral-800 px-3 py-1 rounded-full">
                          <Calendar size={16} /> 
                          {selectedExp.date}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Summary */}
                  <div>
                    <p className="text-lg text-neutral-600 dark:text-neutral-300 leading-relaxed font-light">
                      {selectedExp.description}
                    </p>
                  </div>

                  {/* Tech Stack section */}
                  {selectedExp.techStack && selectedExp.techStack.length > 0 && (
                    <div className="pt-2">
                      <h3 className="text-sm font-bold text-neutral-900 dark:text-white uppercase tracking-wider mb-4 flex items-center gap-2">
                        <Layers size={16} className="text-purple-500" />
                        Tech Stack Used
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {selectedExp.techStack.map((tech, i) => (
                          <span 
                            key={i} 
                            className="px-3 py-1.5 bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 text-sm font-medium rounded-lg border border-neutral-200 dark:border-neutral-700 hover:border-purple-400 hover:bg-purple-50 dark:hover:bg-purple-900/20 hover:text-purple-700 dark:hover:text-purple-300 transition-colors cursor-default"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Impact Metrics section */}
                  {selectedExp.impactMetrics && selectedExp.impactMetrics.length > 0 && (
                    <div className="pt-2">
                      <h3 className="text-sm font-bold text-neutral-900 dark:text-white uppercase tracking-wider mb-5 flex items-center gap-2">
                        <CheckCircle2 size={16} className="text-emerald-500" />
                        Impact & Metrics
                      </h3>
                      <ul className="space-y-4">
                        {selectedExp.impactMetrics.map((metric, i) => (
                          <li key={i} className="flex items-start gap-3">
                            <div className="mt-0.5 shrink-0 w-5 h-5 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center">
                              <CheckCircle2 size={12} className="text-emerald-600 dark:text-emerald-400" />
                            </div>
                            <span className="text-neutral-700 dark:text-neutral-300 leading-relaxed">
                              {metric}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
