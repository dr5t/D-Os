"use client";

import React, { useState } from "react";
import { PROJECTS } from "@/data/portfolio-data";
import { ExternalLink, Monitor, Tag, Code } from "lucide-react";
import { GithubIcon } from "@/components/icons/BrandIcons";
import { motion, AnimatePresence } from "framer-motion";

export const ProjectsApp: React.FC = () => {
  const [selectedProj, setSelectedProj] = useState<typeof PROJECTS[0] | null>(null);
  const [filter, setFilter] = useState<"all" | "featured">("all");

  const displayedProjects = PROJECTS.filter((proj) => {
    if (filter === "featured") return proj.featured;
    return true;
  });

  return (
    <div className="flex h-full text-neutral-800 dark:text-neutral-200 text-xs select-none">
      {/* Sidebar with categories */}
      <div className="w-40 bg-neutral-200/30 dark:bg-neutral-950/20 border-r border-neutral-300/30 dark:border-neutral-800/35 p-3 flex flex-col gap-4 shrink-0">
        <div>
          <div className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider px-2 mb-1">
            Studio Filters
          </div>
          <div className="flex flex-col gap-0.5">
            <button
              onClick={() => setFilter("all")}
              className={`w-full text-left px-2.5 py-1.5 rounded-lg flex items-center gap-2 cursor-pointer transition-colors ${
                filter === "all" ? "bg-indigo-600 text-white font-bold" : "hover:bg-neutral-200/70 dark:hover:bg-neutral-800/30"
              }`}
            >
              <Code className="w-3.5 h-3.5" />
              <span>All Projects ({PROJECTS.length})</span>
            </button>
            <button
              onClick={() => setFilter("featured")}
              className={`w-full text-left px-2.5 py-1.5 rounded-lg flex items-center gap-2 cursor-pointer transition-colors ${
                filter === "featured" ? "bg-indigo-600 text-white font-bold" : "hover:bg-neutral-200/70 dark:hover:bg-neutral-800/30"
              }`}
            >
              <Monitor className="w-3.5 h-3.5" />
              <span>Featured ({PROJECTS.filter(p => p.featured).length})</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main projects grid area */}
      <div className="flex-1 flex flex-col overflow-hidden bg-white/20 dark:bg-neutral-900/5">
        {/* Main List */}
        <div className="flex-1 overflow-auto p-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 auto-rows-max">
          {displayedProjects.map((proj, idx) => (
            <div
              key={idx}
              onClick={() => setSelectedProj(proj)}
              className="flex flex-col bg-neutral-200/40 dark:bg-neutral-800/30 border border-neutral-200/60 dark:border-neutral-800/50 rounded-xl overflow-hidden hover:scale-[1.02] hover:border-indigo-500/25 active:scale-95 transition-all duration-200 cursor-pointer shadow-sm"
            >
              {/* Card Thumbnail */}
              <div className="h-28 bg-gradient-to-br from-indigo-500/10 to-pink-500/10 flex items-center justify-center border-b border-neutral-200/20 dark:border-neutral-800/20 relative group overflow-hidden">
                <div className="p-3 bg-white/10 backdrop-blur-md rounded-full border border-white/20 shadow">
                  <Code className="w-8 h-8 text-indigo-500" />
                </div>
                {proj.featured && (
                  <span className="absolute top-2 right-2 px-2 py-0.5 rounded-full bg-indigo-600/90 text-[8px] font-bold text-white uppercase tracking-wider">
                    Featured
                  </span>
                )}
              </div>

              {/* Title & Description */}
              <div className="p-3 flex-1 flex flex-col justify-between gap-3">
                <div>
                  <h4 className="font-bold text-xs">{proj.title}</h4>
                  <p className="text-[10px] opacity-75 mt-1.5 leading-relaxed line-clamp-3">
                    {proj.description}
                  </p>
                </div>

                {/* Tech tags */}
                {proj.techStack && (
                  <div className="flex flex-wrap gap-1">
                    {proj.techStack.slice(0, 3).map((tech, tIdx) => (
                      <span
                        key={tIdx}
                        className="text-[8px] font-semibold px-1.5 py-0.5 bg-neutral-200 dark:bg-neutral-800 rounded text-neutral-600 dark:text-neutral-400"
                      >
                        {tech}
                      </span>
                    ))}
                    {proj.techStack.length > 3 && (
                      <span className="text-[8px] font-bold text-neutral-400 align-middle self-center">
                        +{proj.techStack.length - 3}
                      </span>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Details drawer Overlay */}
      <AnimatePresence>
        {selectedProj && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProj(null)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 cursor-default pointer-events-auto"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white dark:bg-[#1a1a24] border border-neutral-200 dark:border-neutral-800 w-full max-w-md rounded-2xl overflow-hidden shadow-2xl p-5 text-neutral-800 dark:text-neutral-200 flex flex-col gap-4 text-xs font-semibold"
            >
              <div className="flex justify-between items-start gap-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-indigo-500/10 rounded-lg text-indigo-500">
                    <Code className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-base leading-none">{selectedProj.title}</h3>
                    <p className="text-[10px] font-semibold text-indigo-500 mt-1.5 uppercase tracking-wide">
                      {selectedProj.techStack?.join(" • ") ?? "Tech Stack"}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedProj(null)}
                  className="px-2.5 py-1.5 rounded-lg bg-neutral-200 dark:bg-neutral-800 hover:bg-neutral-300 dark:hover:bg-neutral-700 cursor-pointer"
                >
                  Close
                </button>
              </div>

              <div className="border-t border-neutral-200/50 dark:border-neutral-800/40 pt-3 flex flex-col gap-3">
                <div>
                  <h4 className="text-[10px] uppercase font-bold text-neutral-400 mb-1">Detailed Description</h4>
                  <p className="text-xs font-medium leading-relaxed opacity-90">
                    {selectedProj.details ?? selectedProj.description}
                  </p>
                </div>

                <div className="flex flex-col gap-1.5 mt-2">
                  <h4 className="text-[10px] uppercase font-bold text-neutral-400 mb-1">Actions</h4>
                  <div className="flex gap-2">
                    <a
                      href={selectedProj.github}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 py-2 bg-neutral-200 dark:bg-neutral-800 hover:bg-neutral-300 dark:hover:bg-neutral-700 rounded-lg flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <GithubIcon className="w-3.5 h-3.5" />
                      <span>Code Repository</span>
                    </a>
                    <a
                      href={selectedProj.link}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <span>Launch App</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
export default ProjectsApp;
