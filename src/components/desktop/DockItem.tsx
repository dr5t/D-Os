"use client";

import React, { useRef } from "react";
import { motion, useSpring, useTransform, MotionValue } from "framer-motion";
import { AppID } from "@/types";
import { useWorkspaceStore } from "@/stores/workspace-store";
import Image from "next/image";

interface DockItemProps {
  id: AppID;
  name: string;
  mouseX: MotionValue<number>;
}

const iconMap: Record<AppID, string> = {
  finder: "finder",
  projects: "vscode",
  photos: "photos",
  terminal: "terminal",
  safari: "safari",
  mail: "mail",
  calendar: "calendar",
  contacts: "contacts",
  settings: "settings",
  github: "github",
  linkedin: "linkedin",
  instagram: "instagram",
  spotify: "spotify",
  discord: "discord",
  twitter: "twitter",
  trash: "trash"
};

export const DockItem: React.FC<DockItemProps> = ({ id, name, mouseX }) => {
  const { openApps, focusedWindowId, openApp, dockBounceApp } = useWorkspaceStore();
  const ref = useRef<HTMLDivElement>(null);

  // Magnification animation using framer-motion and mouse coordinates
  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect();
    if (!bounds) return 0;
    // Calculate center point of item
    const centerX = bounds.x + bounds.width / 2;
    return val - centerX;
  });

  // Calculate width/height scale based on cursor distance
  // If cursor is close, scale goes up to 96; otherwise stays at 56 (macOS Sonoma default)
  const widthTransform = useTransform(distance, [-150, 0, 150], [56, 96, 56]);
  const heightTransform = useTransform(distance, [-150, 0, 150], [56, 96, 56]);

  const width = useSpring(widthTransform, {
    mass: 0.1,
    stiffness: 200,
    damping: 15
  });

  const height = useSpring(heightTransform, {
    mass: 0.1,
    stiffness: 200,
    damping: 15
  });

  const isRunning = openApps.includes(id);
  const isFocused = focusedWindowId === id;
  const isBouncing = dockBounceApp === id;

  const handleClick = () => {
    openApp(id);
  };

  const imageName = iconMap[id] || id;

  return (
    <div ref={ref} className="relative flex flex-col items-center group select-none">
      {/* Tooltip */}
      <div className="absolute bottom-18 opacity-0 group-hover:opacity-100 pointer-events-none transition-all duration-200 transform translate-y-2 group-hover:translate-y-0 z-50">
        <div className="bg-[#1e1e2e]/90 text-white border border-white/10 backdrop-blur-md text-[11px] font-semibold px-2.5 py-1 rounded-md shadow-lg whitespace-nowrap">
          {name}
        </div>
      </div>

      {/* App Icon Container */}
      <motion.button
        onClick={handleClick}
        style={{ width, height }}
        animate={isBouncing ? {
          y: [0, -25, 0, -12, 0, -5, 0],
        } : { y: 0 }}
        transition={isBouncing ? {
          duration: 1.2,
          ease: "easeInOut",
          repeat: Infinity,
          repeatDelay: 0.2
        } : {}}
        className="flex items-center justify-center cursor-pointer hover:brightness-110 active:scale-95 transition-all duration-150 origin-bottom relative"
      >
        <div className="w-full h-full relative">
          <Image
            src={`/icons/${imageName}.png`}
            alt={name}
            fill
            sizes="96px"
            className="object-contain pointer-events-none drop-shadow-md"
            unoptimized
          />
        </div>
      </motion.button>

      {/* Running App Indicator Dot */}
      {isRunning && (
        <div 
          className={`absolute -bottom-1.5 w-1.5 h-1.5 rounded-full transition-all duration-300 ${
            isFocused 
              ? "bg-indigo-500 scale-110 shadow-[0_0_5px_rgba(99,102,241,0.8)]" 
              : "bg-neutral-500/80 scale-90"
          }`}
        />
      )}
    </div>
  );
};
