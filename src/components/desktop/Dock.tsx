"use client";

import React, { useRef } from "react";
import { motion, useMotionValue } from "framer-motion";
import { DockItem } from "./DockItem";
import { AppID } from "@/types";
import { useWorkspaceStore } from "@/stores/workspace-store";

interface DockAppInfo {
  id: AppID;
  name: string;
}

export const Dock: React.FC = () => {
  const mouseX = useMotionValue(Infinity);
  const dockRef = useRef<HTMLDivElement>(null);
  const { dockSize, dockAutoHide, dockMagnification, dockShowRunning } = useWorkspaceStore();

  const apps: DockAppInfo[] = [
    { id: "finder", name: "Finder" },
    { id: "journey", name: "My Journey" },
    { id: "projects", name: "Projects" },
    { id: "photos", name: "Photos" },
    { id: "terminal", name: "Terminal" },
    { id: "safari", name: "Safari" },
    { id: "mail", name: "Mail" },
    { id: "calendar", name: "Calendar" },
    { id: "contacts", name: "Contacts" },
    { id: "settings", name: "Settings" },
    { id: "github", name: "GitHub" },
    { id: "linkedin", name: "LinkedIn" },
    { id: "instagram", name: "Instagram" },
    { id: "spotify", name: "Spotify" },
    { id: "discord", name: "Discord" },
    { id: "twitter", name: "X / Twitter" }
  ];

  const handleMouseMove = (e: React.MouseEvent) => {
    mouseX.set(e.clientX);
  };

  const handleMouseLeave = () => {
    mouseX.set(Infinity);
  };

  const getDockClasses = () => {
    const base = "flex items-end gap-2 px-[15px] pt-2 pb-3 rounded-[22px] dock-glass pointer-events-auto max-w-[calc(100vw-24px)] transition-all duration-300";
    if (dockSize === "small") return base + " h-[60px]";
    if (dockSize === "large") return base + " h-[84px]";
    return base + " h-[72px]"; // medium
  };

  return (
    <div className={`fixed left-0 right-0 z-30 flex justify-center pointer-events-none select-none transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
      dockAutoHide ? "bottom-[-90px] hover:bottom-3 h-[120px] items-end" : "bottom-3"
    }`}>
      <motion.div
        ref={dockRef}
        initial={{ opacity: 0, y: 26, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: 0.22, duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={getDockClasses()}
      >
        {apps.map((app) => (
          <DockItem 
            key={app.id} id={app.id} name={app.name} mouseX={mouseX} 
            dockSize={dockSize} dockMagnification={dockMagnification} dockShowRunning={dockShowRunning} 
          />
        ))}

        <div className="w-px h-10 bg-white/22 mx-1 align-bottom self-center shrink-0" />

        <DockItem id="trash" name="Trash" mouseX={mouseX} dockSize={dockSize} dockMagnification={dockMagnification} dockShowRunning={dockShowRunning} />
      </motion.div>
    </div>
  );
};
