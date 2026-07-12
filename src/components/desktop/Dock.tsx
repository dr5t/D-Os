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
        className="flex w-auto items-end gap-2.5 px-[18px] pt-2.5 pb-3 rounded-[26px] dock-glass pointer-events-auto max-w-[calc(100vw-24px)] transition-all duration-300"
      >
        {apps.map((app) => (
          <DockItem key={app.id} id={app.id} name={app.name} mouseX={mouseX} />
        ))}

        <div className="w-px h-10 bg-white/22 mx-1 align-bottom self-center shrink-0" />

        <DockItem id="trash" name="Trash" mouseX={mouseX} />
      </div>
    </div>
  );
};
