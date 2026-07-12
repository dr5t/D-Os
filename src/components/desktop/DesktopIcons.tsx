"use client";

import React from "react";
import Draggable from "react-draggable";
import { motion } from "framer-motion";
import { useWorkspaceStore } from "@/stores/workspace-store";
import { useFinderStore } from "@/stores/finder-store";
import { AppID, FinderSection } from "@/types";
import Image from "next/image";

interface DesktopIconInfo {
  label: string;
  appId: AppID;
  section?: FinderSection;
  iconName: string;
  defaultY: number;
}

export const DesktopIcons: React.FC = () => {
  const openApp = useWorkspaceStore((state) => state.openApp);
  const setActiveSection = useFinderStore((state) => state.setActiveSection);
  const [selectedIcon, setSelectedIcon] = React.useState<string | null>(null);

  const icons: DesktopIconInfo[] = [
    {
      label: "Finder",
      appId: "finder",
      section: "recents",
      iconName: "finder",
      defaultY: 50,
    },
    {
      label: "Projects",
      appId: "projects",
      iconName: "vscode",
      defaultY: 150,
    },
    {
      label: "Terminal",
      appId: "terminal",
      iconName: "terminal",
      defaultY: 250,
    },
    {
      label: "My Resume",
      appId: "finder",
      section: "resume",
      iconName: "notes",
      defaultY: 350,
    },
    {
      label: "Contact",
      appId: "mail",
      iconName: "mail",
      defaultY: 450,
    },
  ];

  const handleDoubleClick = (icon: DesktopIconInfo) => {
    if (icon.section) {
      setActiveSection(icon.section);
    }
    openApp(icon.appId);
  };

  return (
    <div
      className="absolute inset-0 z-0 pointer-events-none p-4 select-none"
      onClick={() => setSelectedIcon(null)}
    >
      {icons.map((icon, idx) => {
        const iconRef = React.createRef<HTMLDivElement>();
        const isSelected = selectedIcon === icon.label;
        return (
          <Draggable
            key={idx}
            nodeRef={iconRef}
            bounds="parent"
          >
            <motion.div
              ref={iconRef}
              initial={{ opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 0.12 + idx * 0.055, duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => {
                e.stopPropagation();
                setSelectedIcon(icon.label);
              }}
              onDoubleClick={() => handleDoubleClick(icon)}
              className={`absolute pointer-events-auto w-20 flex flex-col items-center gap-1.5 p-1 rounded-lg cursor-pointer text-center group transition-all duration-150 ${
                isSelected
                  ? "bg-sky-500/30 ring-1 ring-white/30"
                  : "hover:bg-white/10 active:bg-white/15"
              }`}
              style={{ right: 20, top: icon.defaultY }}
            >
              <div className="w-10 h-10 relative transform group-hover:scale-105 group-hover:drop-shadow-[0_0_18px_rgba(255,255,255,0.35)] transition-all duration-200">
                <Image
                  src={`/icons/${icon.iconName}.png`}
                  alt={icon.label}
                  fill
                  sizes="40px"
                  className="object-contain drop-shadow-md pointer-events-none"
                  unoptimized
                />
              </div>
              <span className="text-[11px] font-semibold text-white tracking-wide leading-tight drop-shadow-[0_1.5px_1.5px_rgba(0,0,0,0.8)] text-shadow-sm select-none">
                {icon.label}
              </span>
            </motion.div>
          </Draggable>
        );
      })}
    </div>
  );
};
