"use client";

import React, { useState } from "react";
import { PROJECTS } from "@/data/portfolio-data";
import { ExternalLink, Monitor, Code, ArrowLeft, Layers, Target, Flag, Rocket, Server, Database, Globe } from "lucide-react";
import { GithubIcon } from "@/components/icons/BrandIcons";
import { motion, AnimatePresence } from "framer-motion";

// Project Case Study View Component
const ProjectCaseStudy: React.FC<{ proj: typeof PROJECTS[0], onBack: () => void }> = ({ proj, onBack }) => {
  const [activeTab, setActiveTab] = useState<"overview" | "architecture">("overview");

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="absolute inset-0 bg-white dark:bg-[#1a1a24] z-20 flex flex-col"
    >
      {/* Top Header */}
      <div className="h-14 border-b border-neutral-200 dark:border-neutral-800 flex items-center px-4 justify-between bg-neutral-50 dark:bg-neutral-900/50 shrink-0">
        <div className="flex items-center gap-3">
          <button 
            onClick={onBack}
            className="p-1.5 hover:bg-neutral-200 dark:hover:bg-neutral-800 rounded-md transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h2 className="font-bold text-sm leading-tight">{proj.title}</h2>
            <p className="text-[10px] text-neutral-500 font-medium">Case Study</p>
          </div>
        </div>
        
        {/* Tabs */}
        <div className="flex bg-neutral-200/50 dark:bg-neutral-800/50 p-1 rounded-lg">
          <button 
            onClick={() => setActiveTab("overview")}
            className={`px-3 py-1 rounded-md text-[11px] font-semibold transition-all ${activeTab === "overview" ? "bg-white dark:bg-neutral-700 shadow-sm" : "opacity-70 hover:opacity-100"}`}
          >
            Overview
          </button>
          {proj.architecture && (
            <button 
              onClick={() => setActiveTab("architecture")}
              className={`px-3 py-1 rounded-md text-[11px] font-semibold transition-all ${activeTab === "architecture" ? "bg-white dark:bg-neutral-700 shadow-sm" : "opacity-70 hover:opacity-100"}`}
            >
              Architecture
            </button>
          )}
        </div>
        
        <div className="flex items-center gap-2">
           <a href={proj.github} target="_blank" rel="noreferrer" className="p-1.5 hover:bg-neutral-200 dark:hover:bg-neutral-800 rounded-md transition-colors">
            <GithubIcon className="w-4 h-4" />
          </a>
          <a href={proj.link} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-md transition-colors text-[11px] font-bold">
            <span>View Live</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto p-8">
        <div className="max-w-3xl mx-auto space-y-12 pb-12">
          
          {activeTab === "overview" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-12">
              
              {/* Header */}
              <div className="space-y-4">
                <div className="w-16 h-16 bg-gradient-to-br from-indigo-500/20 to-pink-500/20 rounded-2xl flex items-center justify-center border border-indigo-500/20">
                  <Code className="w-8 h-8 text-indigo-500" />
                </div>
                <h1 className="text-3xl font-extrabold tracking-tight">{proj.title}</h1>
                <p className="text-lg text-neutral-500 dark:text-neutral-400 font-medium leading-relaxed">
                  {proj.description}
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  {proj.techStack?.map(tech => (
                    <span key={tech} className="px-2.5 py-1 bg-neutral-100 dark:bg-neutral-800 rounded-md text-[11px] font-bold text-neutral-600 dark:text-neutral-300">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Case Study Sections */}
              {proj.businessGoal && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-indigo-500">
                      <Target className="w-4 h-4" />
                      <h3 className="font-bold text-sm uppercase tracking-wider">Business Goal</h3>
                    </div>
                    <p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
                      {proj.businessGoal}
                    </p>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-pink-500">
                      <Flag className="w-4 h-4" />
                      <h3 className="font-bold text-sm uppercase tracking-wider">User Problem</h3>
                    </div>
                    <p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
                      {proj.userProblem}
                    </p>
                  </div>
                </div>
              )}

              {proj.strategy && (
                <div className="space-y-3 p-6 bg-neutral-50 dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-800">
                  <h3 className="font-bold text-sm uppercase tracking-wider text-neutral-800 dark:text-neutral-200">Strategy & Implementation</h3>
                  <p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
                    <strong>Strategy:</strong> {proj.strategy}
                  </p>
                  <p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
                    <strong>Implementation:</strong> {proj.implementation}
                  </p>
                </div>
              )}

              {proj.obstacles && (
                <div className="space-y-3">
                  <h3 className="font-bold text-sm uppercase tracking-wider text-red-500">Obstacles & Solutions</h3>
                  <p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-300 pl-4 border-l-2 border-red-500/30">
                    {proj.obstacles}
                  </p>
                </div>
              )}

              {proj.results && (
                <div className="space-y-3 p-6 bg-emerald-50 dark:bg-emerald-900/10 rounded-xl border border-emerald-200 dark:border-emerald-900/30">
                  <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
                    <Rocket className="w-4 h-4" />
                    <h3 className="font-bold text-sm uppercase tracking-wider">Results</h3>
                  </div>
                  <p className="text-sm leading-relaxed text-emerald-800 dark:text-emerald-200 font-medium">
                    {proj.results}
                  </p>
                </div>
              )}

            </motion.div>
          )}

          {activeTab === "architecture" && proj.architecture && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-12">
              <div className="space-y-2">
                <h2 className="text-2xl font-bold">System Architecture</h2>
                <p className="text-neutral-500">High-level component interactions and technology stack.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Frontend */}
                {proj.architecture.frontend && (
                  <div className="p-5 rounded-xl border border-blue-200 dark:border-blue-900/50 bg-blue-50 dark:bg-blue-950/20">
                    <div className="flex items-center gap-2 mb-4 text-blue-600 dark:text-blue-400">
                      <Monitor className="w-5 h-5" />
                      <h3 className="font-bold">Frontend / Client</h3>
                    </div>
                    <ul className="space-y-2">
                      {proj.architecture.frontend.map(item => (
                        <li key={item} className="text-sm font-medium flex items-center gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Backend */}
                {proj.architecture.backend && (
                  <div className="p-5 rounded-xl border border-emerald-200 dark:border-emerald-900/50 bg-emerald-50 dark:bg-emerald-950/20">
                    <div className="flex items-center gap-2 mb-4 text-emerald-600 dark:text-emerald-400">
                      <Server className="w-5 h-5" />
                      <h3 className="font-bold">Backend / API</h3>
                    </div>
                    <ul className="space-y-2">
                      {proj.architecture.backend.map(item => (
                        <li key={item} className="text-sm font-medium flex items-center gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Database */}
                {proj.architecture.database && (
                  <div className="p-5 rounded-xl border border-orange-200 dark:border-orange-900/50 bg-orange-50 dark:bg-orange-950/20">
                    <div className="flex items-center gap-2 mb-4 text-orange-600 dark:text-orange-400">
                      <Database className="w-5 h-5" />
                      <h3 className="font-bold">Data Layer</h3>
                    </div>
                    <ul className="space-y-2">
                      {proj.architecture.database.map(item => (
                        <li key={item} className="text-sm font-medium flex items-center gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-orange-500" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* External APIs / Deployment */}
                {(proj.architecture.externalAPIs || proj.architecture.deployment) && (
                  <div className="p-5 rounded-xl border border-purple-200 dark:border-purple-900/50 bg-purple-50 dark:bg-purple-950/20">
                    <div className="flex items-center gap-2 mb-4 text-purple-600 dark:text-purple-400">
                      <Globe className="w-5 h-5" />
                      <h3 className="font-bold">Integrations & Infra</h3>
                    </div>
                    <ul className="space-y-2">
                      {proj.architecture.externalAPIs?.map(item => (
                        <li key={item} className="text-sm font-medium flex items-center gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                          {item}
                        </li>
                      ))}
                      {proj.architecture.deployment?.map(item => (
                        <li key={item} className="text-sm font-medium flex items-center gap-2 text-purple-700 dark:text-purple-300">
                          <Layers className="w-3.5 h-3.5" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

              </div>
            </motion.div>
          )}

        </div>
      </div>
    </motion.div>
  );
};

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

      {/* Full Screen Details View */}
      <AnimatePresence>
        {selectedProj && (
          <ProjectCaseStudy 
            proj={selectedProj} 
            onBack={() => setSelectedProj(null)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
};
export default ProjectsApp;
