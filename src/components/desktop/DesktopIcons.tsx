"use client";

import React, { useRef } from "react";
import Draggable from "react-draggable";
import { useWorkspaceStore } from "@/stores/workspace-store";
import { useFinderStore } from "@/stores/finder-store";
import { AppID, FinderSection } from "@/types";
import { Folder, Code, Terminal, FileText, Mail } from "lucide-react";

interface DesktopIconInfo {
  label: string;
  appId: AppID;
  section?: FinderSection;
  icon: React.ReactNode;
  defaultPosition: { x: number; y: number };
}

export const DesktopIcons: React.FC = () => {
  const openApp = useWorkspaceStore((state) => state.openApp);
  const setActiveSection = useFinderStore((state) => state.setActiveSection);

  const icons: DesktopIconInfo[] = [
    {
      label: "Finder",
      appId: "finder",
      icon: <Folder className="w-10 h-10 text-sky-400 drop-shadow-md" />,
      defaultPosition: { x: 20, y: 50 },
    },
    {
      label: "Projects",
      appId: "projects",
      icon: <Code className="w-10 h-10 text-emerald-400 drop-shadow-md" />,
      defaultPosition: { x: 20, y: 150 },
    },
    {
      label: "Terminal",
      appId: "terminal",
      icon: <Terminal className="w-10 h-10 text-neutral-300 drop-shadow-md" />,
      defaultPosition: { x: 20, y: 250 },
    },
    {
      label: "My Resume",
      appId: "finder",
      section: "resume",
      icon: <FileText className="w-10 h-10 text-amber-400 drop-shadow-md" />,
      defaultPosition: { x: 20, y: 350 },
    },
    {
      label: "Contact",
      appId: "mail",
      icon: <Mail className="w-10 h-10 text-indigo-400 drop-shadow-md" />,
      defaultPosition: { x: 20, y: 450 },
    },
  ];

  const handleDoubleClick = (icon: DesktopIconInfo) => {
    if (icon.section) {
      setActiveSection(icon.section);
    }
    openApp(icon.appId);
  };

  return (
    <div className="absolute inset-0 z-0 pointer-events-none p-4 select-none">
      {icons.map((icon, idx) => {
        const iconRef = React.createRef<HTMLDivElement>();
        return (
          <Draggable
            key={idx}
            nodeRef={iconRef}
            defaultPosition={icon.defaultPosition}
            bounds="parent"
          >
            <div
              ref={iconRef}
              onDoubleClick={() => handleDoubleClick(icon)}
              className="absolute pointer-events-auto w-20 flex flex-col items-center gap-1.5 p-1 rounded-lg hover:bg-white/10 dark:hover:bg-white/5 active:bg-white/15 cursor-pointer text-center group transition-colors duration-150"
            >
              <div className="transform group-hover:scale-105 transition-transform duration-200">
                {icon.icon}
              </div>
              <span className="text-[11px] font-semibold text-white tracking-wide leading-tight drop-shadow-[0_1.5px_1.5px_rgba(0,0,0,0.8)] text-shadow-sm select-none">
                {icon.label}
              </span>
            </div>
          </Draggable>
        );
      })}
    </div>
  );
};
