"use client";

import React, { useRef } from "react";
import { useMotionValue } from "framer-motion";
import { DockItem } from "./DockItem";
import { AppID } from "@/types";
import { 
  Folder, Code, Image, Terminal, Compass, Mail, Calendar, 
  Users, Settings, Trash2
} from "lucide-react";
import { GithubIcon, LinkedinIcon, InstagramIcon, DiscordIcon, XIcon } from "@/components/icons/BrandIcons";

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
    // eslint-disable-next-line jsx-a11y/alt-text
    { id: "photos", name: "Photos", icon: <Image className="w-6 h-6 text-rose-500" /> },
    { id: "terminal", name: "Terminal", icon: <Terminal className="w-6 h-6 text-neutral-300" /> },
    { id: "safari", name: "Safari", icon: <Compass className="w-6 h-6 text-blue-500" /> },
    { id: "mail", name: "Mail", icon: <Mail className="w-6 h-6 text-indigo-500" /> },
    { id: "calendar", name: "Calendar", icon: <Calendar className="w-6 h-6 text-red-500" /> },
    { id: "contacts", name: "Contacts", icon: <Users className="w-6 h-6 text-orange-500" /> },
    { id: "settings", name: "Settings", icon: <Settings className="w-6 h-6 text-gray-500" /> },
    { id: "github", name: "GitHub", icon: <GithubIcon className="w-6 h-6 text-neutral-800 dark:text-neutral-100" /> },
    { id: "linkedin", name: "LinkedIn", icon: <LinkedinIcon className="w-6 h-6 text-blue-600" /> },
    { id: "instagram", name: "Instagram", icon: <InstagramIcon className="w-6 h-6 text-pink-600" /> },
    { id: "discord", name: "Discord", icon: <DiscordIcon className="w-6 h-6" /> },
    { id: "twitter", name: "X / Twitter", icon: <XIcon className="w-5.5 h-5.5 fill-current" /> },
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
