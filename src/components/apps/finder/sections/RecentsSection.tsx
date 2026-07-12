"use client";

import React from "react";
import { FileCode, FileText, FileSpreadsheet, FileMinus, FileImage } from "lucide-react";
import { useWorkspaceStore } from "@/stores/workspace-store";
import { useFinderStore } from "@/stores/finder-store";
import { AppID, FinderSection } from "@/types";

interface RecentFile {
  name: string;
  type: string;
  timestamp: string;
  targetApp: AppID;
  targetSection?: FinderSection;
  icon: React.ReactNode;
}

export const RecentsSection: React.FC = () => {
  const openApp = useWorkspaceStore((state) => state.openApp);
  const setActiveSection = useFinderStore((state) => state.setActiveSection);

  const recents: RecentFile[] = [
    {
      name: "PortfolioOS-v2.fig",
      type: "Figma Design",
      timestamp: "Today, 10:45 AM",
      targetApp: "photos",
      icon: <FileImage className="w-8 h-8 text-pink-500" />,
    },
    {
      name: "Karespot Strategy.pdf",
      type: "PDF Document",
      timestamp: "Yesterday, 3:20 PM",
      targetApp: "projects",
      icon: <FileText className="w-8 h-8 text-rose-500" />,
    },
    {
      name: "DSA Progress.md",
      type: "Markdown Notes",
      timestamp: "Yesterday, 9:15 AM",
      targetApp: "settings",
      icon: <FileCode className="w-8 h-8 text-indigo-500" />,
    },
    {
      name: "BGMI Event Plan.docx",
      type: "Word Document",
      timestamp: "Last week, Monday",
      targetApp: "finder",
      targetSection: "experience",
      icon: <FileSpreadsheet className="w-8 h-8 text-blue-500" />,
    },
    {
      name: "Campus MVP Application.pdf",
      type: "PDF Application",
      timestamp: "Last week, Friday",
      targetApp: "finder",
      targetSection: "achievements",
      icon: <FileMinus className="w-8 h-8 text-amber-500" />,
    },
  ];

  const handleOpenFile = (file: RecentFile) => {
    if (file.targetSection) {
      setActiveSection(file.targetSection);
    }
    openApp(file.targetApp);
  };

  const viewMode = useFinderStore((state) => state.viewMode);

  if (viewMode === "list") {
    return (
      <div className="w-full text-xs select-none">
        <div className="grid grid-cols-3 border-b border-neutral-200 dark:border-neutral-800 pb-2 mb-2 font-bold opacity-75">
          <span>Name</span>
          <span>Kind</span>
          <span>Date Modified</span>
        </div>
        <div className="flex flex-col gap-1">
          {recents.map((file, idx) => (
            <div
              key={idx}
              onDoubleClick={() => handleOpenFile(file)}
              className="grid grid-cols-3 py-1.5 px-2 hover:bg-indigo-600/10 rounded cursor-pointer items-center transition-colors"
            >
              <div className="flex items-center gap-2 font-semibold">
                <div className="scale-75 origin-left">{file.icon}</div>
                <span className="truncate">{file.name}</span>
              </div>
              <span className="opacity-70">{file.type}</span>
              <span className="opacity-70">{file.timestamp}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 p-2 select-none">
      {recents.map((file, idx) => (
        <div
          key={idx}
          onDoubleClick={() => handleOpenFile(file)}
          className="flex flex-col items-center gap-2 p-3 rounded-lg hover:bg-neutral-200/50 dark:hover:bg-neutral-800/40 cursor-pointer text-center group transition-colors"
        >
          <div className="transform group-hover:scale-105 transition-transform">
            {file.icon}
          </div>
          <span className="text-xs font-semibold truncate w-full">{file.name}</span>
          <span className="text-[10px] opacity-60 truncate w-full">{file.timestamp}</span>
        </div>
      ))}
    </div>
  );
};
export default RecentsSection;
