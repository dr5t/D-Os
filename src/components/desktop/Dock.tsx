"use client";

import React, { useRef } from "react";
import { useMotionValue } from "framer-motion";
import { DockItem } from "./DockItem";
import { AppID } from "@/types";

interface DockAppInfo {
  id: AppID;
  name: string;
}

export const Dock: React.FC = () => {
  const mouseX = useMotionValue(Infinity);
  const dockRef = useRef<HTMLDivElement>(null);

  const apps: DockAppInfo[] = [
    { id: "finder", name: "Finder" },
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

  return (
    <div className="fixed bottom-3 left-0 right-0 z-30 flex justify-center pointer-events-none select-none">
      <div
        ref={dockRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="flex items-end gap-3 px-4 py-2.5 rounded-2xl bg-white/20 dark:bg-black/35 border border-white/20 dark:border-white/10 backdrop-blur-2xl shadow-2xl pointer-events-auto h-[62px] max-w-[95vw] transition-all duration-300"
      >
        {/* Main Apps */}
        {apps.map((app) => (
          <DockItem key={app.id} id={app.id} name={app.name} mouseX={mouseX} />
        ))}

        {/* Separator line */}
        <div className="w-px h-10 bg-black/15 dark:bg-white/15 mx-1 align-bottom self-center shrink-0" />

        {/* Trash App (on the right of the separator) */}
        <DockItem id="trash" name="Trash" mouseX={mouseX} />
      </div>
    </div>
  );
};
