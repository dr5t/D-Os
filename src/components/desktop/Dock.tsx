"use client";

import React, { useRef } from "react";
import { useMotionValue } from "framer-motion";
import { DockItem } from "./DockItem";
import { AppID } from "@/types";
import { 
  Folder, Code, Image, Terminal, Compass, Mail, Calendar, 
  Users, Settings, Trash2, Github, Linkedin, Instagram,
  MessageCircle, Twitter
} from "lucide-react";

// Custom SVG components for third party apps to make dock look premium
const DiscordIcon = () => (
  <svg viewBox="0 0 127.14 96.36" className="w-6 h-6 fill-current">
    <path d="M107.7,8.07A105.15,105.15,0,0,0,77.26,0a77.19,77.19,0,0,0-3.3,6.83A96.67,96.67,0,0,0,52.88,6.83,77.19,77.19,0,0,0,49.58,0,105.15,105.15,0,0,0,19.14,8.07C-3.41,41.76-3.86,75,19.59,96a105.73,105.73,0,0,0,32.12-16.14,78.66,78.66,0,0,0,6.77-11A68.86,68.86,0,0,1,45,63.13c1.17-.86,2.3-1.79,3.39-2.75a75.4,75.4,0,0,0,56.9,0c1.09,1,2.22,1.89,3.39,2.75a68.86,68.86,0,0,1-13.48,5.77,78.66,78.66,0,0,0,6.77,11,105.73,105.73,0,0,0,32.12,16.14c23.45-21,23-54.24.45-87.93ZM42.45,65.69C36.18,65.69,31,60,31,53S36.18,40.36,42.45,40.36,53.83,46,53.83,53,48.72,65.69,42.45,65.69Zm42.24,0C78.41,65.69,73.3,60,73.3,53S78.41,40.36,84.69,40.36,96.07,46,96.07,53,91,65.69,84.69,65.69Z"/>
  </svg>
);

const XIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5.5 h-5.5 fill-current">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);

interface DockAppInfo {
  id: AppID;
  name: string;
  icon: React.ReactNode;
}

export const Dock: React.FC = () => {
  const mouseX = useMotionValue(Infinity);
  const dockRef = useRef<HTMLDivElement>(null);

  const apps: DockAppInfo[] = [
    { id: "finder", name: "Finder", icon: <Folder className="w-6 h-6 text-sky-500" /> },
    { id: "projects", name: "Projects", icon: <Code className="w-6 h-6 text-emerald-500" /> },
    { id: "photos", name: "Photos", icon: <Image className="w-6 h-6 text-rose-500" /> },
    { id: "terminal", name: "Terminal", icon: <Terminal className="w-6 h-6 text-neutral-300" /> },
    { id: "safari", name: "Safari", icon: <Compass className="w-6 h-6 text-blue-500" /> },
    { id: "mail", name: "Mail", icon: <Mail className="w-6 h-6 text-indigo-500" /> },
    { id: "calendar", name: "Calendar", icon: <Calendar className="w-6 h-6 text-red-500" /> },
    { id: "contacts", name: "Contacts", icon: <Users className="w-6 h-6 text-orange-500" /> },
    { id: "settings", name: "Settings", icon: <Settings className="w-6 h-6 text-gray-500" /> },
    { id: "github", name: "GitHub", icon: <Github className="w-6 h-6 text-neutral-800 dark:text-neutral-100" /> },
    { id: "linkedin", name: "LinkedIn", icon: <Linkedin className="w-6 h-6 text-blue-600" /> },
    { id: "instagram", name: "Instagram", icon: <Instagram className="w-6 h-6 text-pink-600" /> },
    { id: "discord", name: "Discord", icon: <DiscordIcon /> },
    { id: "twitter", name: "X / Twitter", icon: <XIcon /> },
    { id: "trash", name: "Trash", icon: <Trash2 className="w-6 h-6 text-neutral-600 dark:text-neutral-400" /> }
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
        {/* Left Side: System Apps */}
        {apps.slice(0, 9).map((app) => (
          <DockItem key={app.id} id={app.id} name={app.name} icon={app.icon} mouseX={mouseX} />
        ))}

        {/* Separator line */}
        <div className="w-px h-10 bg-black/15 dark:bg-white/15 mx-1 align-bottom self-center" />

        {/* Right Side: Social & External Apps */}
        {apps.slice(9).map((app) => (
          <DockItem key={app.id} id={app.id} name={app.name} icon={app.icon} mouseX={mouseX} />
        ))}
      </div>
    </div>
  );
};
