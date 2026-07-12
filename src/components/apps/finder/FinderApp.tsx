"use client";

import React from "react";
import { useFinderStore } from "@/stores/finder-store";
import { useWorkspaceStore } from "@/stores/workspace-store";
import { FinderSection, AppID } from "@/types";
import { 
  ChevronLeft, ChevronRight, Grid, List, Search,
  Clock, User, GraduationCap, Briefcase, Award, Code, Image as ImageIcon, FileText,
  Mail, MessageCircle
} from "lucide-react";
import { GithubIcon, LinkedinIcon, InstagramIcon } from "@/components/icons/BrandIcons";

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

const TwitterIcon = (props: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={props.className} fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);

export const FinderApp: React.FC = () => {
  const { 
    activeSection, viewMode, searchQuery, history, historyIndex,
    setActiveSection, setViewMode, setSearchQuery, navigateBack, navigateForward 
  } = useFinderStore();

  const openApp = useWorkspaceStore((state) => state.openApp);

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

  const socialItems = [
    { id: "github", label: "GitHub Profile", icon: GithubIcon },
    { id: "linkedin", label: "LinkedIn Connect", icon: LinkedinIcon },
    { id: "instagram", label: "Instagram Grid", icon: InstagramIcon },
    { id: "discord", label: "Discord Server", icon: MessageCircle },
    { id: "twitter", label: "X / Twitter Feed", icon: TwitterIcon }
  ] as const;

  // Custom helper icon
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  function FolderGridIcon(props: any) {
    return <Code {...props} />;
  }

  const renderSectionContent = () => {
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

  const handleSocialClick = (id: AppID) => {
    openApp(id);
  };

  // Generate breadcrumb layout: "Finder > Section"
  const activeLabel = sidebarItems.find(item => item.id === activeSection)?.label ?? "Finder";

  return (
    <div className="flex h-full text-neutral-800 dark:text-neutral-200 text-xs">
      {/* Sidebar Navigation */}
      <div className="w-44 bg-neutral-200/30 dark:bg-neutral-950/20 border-r border-neutral-300/30 dark:border-neutral-800/35 p-3 flex flex-col justify-between shrink-0 select-none">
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
                  <button
                    key={item.id}
                    onClick={() => setActiveSection(item.id as FinderSection)}
                    className={`w-full text-left px-2.5 py-1.5 rounded-lg flex items-center gap-2 cursor-pointer transition-colors duration-150 ${
                      isSelected
                        ? "bg-indigo-600 text-white font-bold"
                        : "hover:bg-neutral-200/70 dark:hover:bg-neutral-800/30"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Socials Group */}
          <div>
            <div className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider px-2 mb-1">
              Social Links
            </div>
            <div className="flex flex-col gap-0.5">
              {socialItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleSocialClick(item.id as AppID)}
                    className="w-full text-left px-2.5 py-1.5 rounded-lg flex items-center gap-2 hover:bg-neutral-200/70 dark:hover:bg-neutral-800/30 cursor-pointer transition-colors duration-150"
                  >
                    <Icon className="w-3.5 h-3.5 text-neutral-500 dark:text-neutral-400" />
                    <span className="truncate">{item.label}</span>
                  </button>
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
        <div className="h-11 bg-neutral-200/40 dark:bg-neutral-900/50 border-b border-neutral-300/30 dark:border-neutral-800/40 flex items-center justify-between px-4 shrink-0 select-none">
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
        <div className="flex-1 overflow-auto p-4 bg-white/20 dark:bg-neutral-900/5">
          {renderSectionContent()}
        </div>
      </div>
    </div>
  );
};
export default FinderApp;
