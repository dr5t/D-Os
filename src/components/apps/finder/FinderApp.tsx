"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useFinderStore } from "@/stores/finder-store";
import { FinderSection } from "@/types";
import { 
  ChevronLeft, ChevronRight, Grid, List, Search,
  Clock, User, GraduationCap, Briefcase, Award, Code, Image as ImageIcon, FileText,
  Mail
} from "lucide-react";

// Import sections
import { RecentsSection } from "./sections/RecentsSection";
import { AboutSection } from "./sections/AboutSection";
import { EducationSection } from "./sections/EducationSection";
import { ExperienceSection } from "./sections/ExperienceSection";
import { SkillsSection } from "./sections/SkillsSection";
import { ProjectsSection } from "./sections/ProjectsSection";
import { PhotosSection } from "./sections/PhotosSection";
import { ResumeSection } from "./sections/ResumeSection";
import { AchievementsSection } from "./sections/AchievementsSection";
import { ContactSection } from "./sections/ContactSection";

export const FinderApp: React.FC = () => {
  const { 
    activeSection, viewMode, searchQuery, history, historyIndex,
    setActiveSection, setViewMode, setSearchQuery, navigateBack, navigateForward 
  } = useFinderStore();

  const sidebarItems = [
    { id: "recents", label: "Recents", icon: Clock },
    { id: "about", label: "About Me", icon: User },
    { id: "education", label: "Education", icon: GraduationCap },
    { id: "experience", label: "Experience", icon: Briefcase },
    { id: "skills", label: "Skills", icon: Code },
    { id: "projects", label: "Projects", icon: FolderGridIcon },
    { id: "photos", label: "Photos", icon: ImageIcon },
    { id: "resume", label: "Resume", icon: FileText },
    { id: "achievements", label: "Achievements", icon: Award },
    { id: "contact", label: "Contact", icon: Mail }
  ] as const;

  // Custom helper icon
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  function FolderGridIcon(props: any) {
    return <Code {...props} />;
  }

  const renderSectionContent = () => {
    if (searchQuery.trim()) {
      const matches = sidebarItems.filter((item) =>
        `${item.label} ${item.id}`.toLowerCase().includes(searchQuery.toLowerCase())
      );

      return (
        <div className="flex flex-col gap-2">
          {matches.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id as FinderSection)}
                className="flex items-center gap-3 rounded-lg px-3 py-2 text-left text-sm font-semibold hover:bg-neutral-200/60 dark:hover:bg-neutral-800/40"
              >
                <Icon className="h-4 w-4 text-neutral-500" />
                {item.label}
              </button>
            );
          })}
          {matches.length === 0 && <div className="p-4 text-sm opacity-60">No results</div>}
        </div>
      );
    }

    switch (activeSection) {
      case "recents":
        return <RecentsSection />;
      case "about":
        return <AboutSection />;
      case "education":
        return <EducationSection />;
      case "experience":
        return <ExperienceSection />;
      case "skills":
        return <SkillsSection />;
      case "projects":
        return <ProjectsSection />;
      case "photos":
        return <PhotosSection />;
      case "resume":
        return <ResumeSection />;
      case "achievements":
        return <AchievementsSection />;
      case "contact":
        return <ContactSection />;
      default:
        return <RecentsSection />;
    }
  };

  // Generate breadcrumb layout: "Finder > Section"
  const activeLabel = sidebarItems.find(item => item.id === activeSection)?.label ?? "Finder";

  return (
    <div className="flex h-full text-neutral-800 dark:text-neutral-200 text-xs">
      {/* Sidebar Navigation */}
      <div className="w-48 bg-neutral-200/30 dark:bg-neutral-950/20 border-r border-neutral-300/30 dark:border-neutral-800/35 p-3 flex flex-col justify-between shrink-0 select-none">
        <div className="flex flex-col gap-4">
          {/* Favorites Group */}
          <div>
            <div className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider px-2 mb-1">
              Favorites
            </div>
            <div className="flex flex-col gap-0.5">
              {sidebarItems.map((item) => {
                const Icon = item.icon;
                const isSelected = activeSection === item.id;
                return (
                  <motion.button
                    key={item.id}
                    whileHover={{ x: 3 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setActiveSection(item.id as FinderSection)}
                    className={`w-full text-left px-2.5 py-1.5 rounded-md flex items-center gap-2 cursor-pointer transition-colors duration-150 ${
                      isSelected
                        ? "bg-indigo-600 text-white font-bold"
                        : "hover:bg-neutral-200/70 dark:hover:bg-neutral-800/30"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{item.label}</span>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Small storage stats at bottom */}
        <div className="px-2 opacity-50 text-[10px] leading-tight select-none">
          Mac HD: 84 GB free / 512 GB
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden bg-white/40 dark:bg-neutral-900/10">
        {/* Toolbar */}
        <div className="h-12 bg-neutral-200/40 dark:bg-neutral-900/50 border-b border-neutral-300/30 dark:border-neutral-800/40 flex items-center justify-between px-4 shrink-0 select-none">
          {/* Back & Forward + Breadcrumbs */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              <button
                onClick={navigateBack}
                disabled={historyIndex <= 0}
                className="p-1 hover:bg-black/5 dark:hover:bg-white/10 rounded cursor-pointer disabled:opacity-30 disabled:cursor-default transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={navigateForward}
                disabled={historyIndex >= history.length - 1}
                className="p-1 hover:bg-black/5 dark:hover:bg-white/10 rounded cursor-pointer disabled:opacity-30 disabled:cursor-default transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
            
            {/* Breadcrumb Trail */}
            <div className="text-[10px] font-semibold text-neutral-500 tracking-wider">
              Finder &gt; <span className="text-neutral-700 dark:text-neutral-300 font-bold">{activeLabel}</span>
            </div>
          </div>

          {/* View Toggles + Search */}
          <div className="flex items-center gap-3">
            {/* View Grid / List Toggle */}
            <div className="flex bg-neutral-300/45 dark:bg-neutral-800/40 p-0.5 rounded-lg border border-neutral-300/25 dark:border-neutral-700/20">
              <button
                onClick={() => setViewMode("grid")}
                className={`p-1 rounded-md transition-colors cursor-pointer ${
                  viewMode === "grid" ? "bg-white dark:bg-neutral-700 shadow-sm" : "opacity-60"
                }`}
              >
                <Grid className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`p-1 rounded-md transition-colors cursor-pointer ${
                  viewMode === "list" ? "bg-white dark:bg-neutral-700 shadow-sm" : "opacity-60"
                }`}
              >
                <List className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Quick search input */}
            <div className="relative flex items-center">
              <Search className="absolute left-2.5 w-3 h-3 opacity-55" />
              <input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-7 pr-3 py-1 bg-neutral-300/45 dark:bg-neutral-800/40 border border-neutral-300/25 dark:border-neutral-700/20 rounded-lg outline-none w-32 focus:w-40 transition-all duration-200 text-xs"
              />
            </div>
          </div>
        </div>

        {/* Dynamic section renderer */}
        <div className="flex-1 overflow-hidden bg-white/20 dark:bg-neutral-900/5">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSection}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="h-full overflow-auto p-4"
            >
              {renderSectionContent()}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
export default FinderApp;
