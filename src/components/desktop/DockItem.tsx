"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useSpring, useTransform, MotionValue } from "framer-motion";
import { AppID } from "@/types";
import { useWorkspaceStore } from "@/stores/workspace-store";
import Image from "next/image";
import { Trash2 } from "lucide-react";
import { playSound } from "@/utils/audio";

interface DockItemProps {
  id: AppID;
  name: string;
  mouseX: MotionValue<number>;
  dockSize: "small" | "medium" | "large";
  dockMagnification: boolean;
  dockShowRunning: boolean;
}

const iconMap: Partial<Record<AppID, string>> = {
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
  trash: "trash",
  journey: "imessage"
};

export const DockItem: React.FC<DockItemProps> = ({ id, name, mouseX, dockSize, dockMagnification, dockShowRunning }) => {
  const { openApps, focusedWindowId, openApp, closeApp, dockBounceApp, setDockIconRect } = useWorkspaceStore();
  const ref = useRef<HTMLDivElement>(null);
  const [showMenu, setShowMenu] = useState(false);

  // Handle right click
  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    window.dispatchEvent(new Event("close-dock-menus"));
    setShowMenu(true);
  };

  useEffect(() => {
    const closeMenu = () => setShowMenu(false);
    
    window.addEventListener("close-dock-menus", closeMenu);

    if (showMenu) {
      window.addEventListener("click", closeMenu);
      // Let it close if contextmenu happens elsewhere
      window.addEventListener("contextmenu", closeMenu);
    }
    return () => {
      window.removeEventListener("close-dock-menus", closeMenu);
      window.removeEventListener("click", closeMenu);
      window.removeEventListener("contextmenu", closeMenu);
    };
  }, [showMenu]);

  // Magnification animation using framer-motion and mouse coordinates
  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect();
    if (!bounds) return 0;
    // Calculate center point of item
    const centerX = bounds.x + bounds.width / 2;
    return val - centerX;
  });

  const scaleTransform = useTransform(distance, [-150, -92, -46, 0, 46, 92, 150], [1, 1.1, 1.2, 1.4, 1.2, 1.1, 1]);

  const scaleSpring = useSpring(scaleTransform, {
    mass: 0.1,
    stiffness: 200,
    damping: 15
  });

  const scale = dockMagnification ? scaleSpring : 1;

  const isRunning = openApps.includes(id);
  const isFocused = focusedWindowId === id;
  const isBouncing = dockBounceApp === id;
  const isTrashFull = isRunning && id === "trash";

  useEffect(() => {
    const updateRect = () => {
      const bounds = ref.current?.getBoundingClientRect();
      if (!bounds) return;
      setDockIconRect(id, {
        x: bounds.x,
        y: bounds.y,
        width: bounds.width,
        height: bounds.height
      });
    };

    updateRect();
    window.addEventListener("resize", updateRect);
    return () => window.removeEventListener("resize", updateRect);
  }, [id, setDockIconRect]);

  const handleClick = () => {
    if (id === "trash") {
      playSound("trash");
    } else {
      playSound("bloop");
    }
    openApp(id);
  };

  const imageName = iconMap[id] || id;

  const getDimensions = () => {
    if (dockSize === "small") return { containerW: 40, containerH: 42, iconSize: 32 };
    if (dockSize === "large") return { containerW: 60, containerH: 62, iconSize: 50 };
    return { containerW: 50, containerH: 52, iconSize: 40 }; // medium
  };

  const dims = getDimensions();

  return (
    <div 
      ref={ref} 
      className="relative flex shrink-0 flex-col items-center justify-end group select-none transition-all duration-300" 
      style={{ width: dims.containerW, height: dims.containerH }}
      onContextMenu={handleContextMenu}
    >
      {/* Context Menu */}
      {showMenu && (
        <div 
          className="absolute bottom-full mb-3 left-1/2 -translate-x-1/2 w-40 bg-white/75 dark:bg-[#1e1e28]/85 backdrop-blur-2xl border border-neutral-200/50 dark:border-neutral-700/50 rounded-lg shadow-[0_10px_30px_rgba(0,0,0,0.3)] py-1 z-[100] text-neutral-800 dark:text-neutral-200 text-sm font-medium animate-in fade-in slide-in-from-bottom-2 duration-150"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="px-3 py-1.5 mb-1 border-b border-neutral-200/50 dark:border-neutral-700/50">
            <span className="font-semibold text-[13px]">{name}</span>
          </div>
          <button
            onClick={() => {
              if (id === "trash") playSound("trash"); else playSound("bloop");
              openApp(id);
              setShowMenu(false);
            }}
            className="w-full text-left px-3 py-1 hover:bg-blue-500 hover:text-white transition-colors"
          >
            Open
          </button>
          {isRunning && id !== "trash" && (
            <button
              onClick={() => {
                closeApp(id);
                setShowMenu(false);
              }}
              className="w-full text-left px-3 py-1 hover:bg-blue-500 hover:text-white transition-colors"
            >
              Quit
            </button>
          )}
          {id === "trash" && isTrashFull && (
            <button
              onClick={() => {
                closeApp(id);
                setShowMenu(false);
              }}
              className="w-full text-left px-3 py-1 hover:bg-blue-500 hover:text-white transition-colors"
            >
              Empty Trash
            </button>
          )}
        </div>
      )}

      {/* Tooltip */}
      <div className="absolute bottom-[64px] opacity-0 group-hover:opacity-100 pointer-events-none transition-all duration-200 transform translate-y-2 group-hover:translate-y-0 z-50">
        <div className="bg-neutral-950/72 text-white border border-white/18 backdrop-blur-xl text-[11px] font-semibold px-2.5 py-1 rounded-md shadow-lg whitespace-nowrap">
          {name}
        </div>
      </div>

      {/* App Icon Container */}
      <motion.button
        onClick={handleClick}
        style={{ width: dims.iconSize, height: dims.iconSize, scale }}
        animate={isBouncing ? {
          y: [0, -25, 0, -12, 0, -5, 0],
        } : { y: 0 }}
        transition={isBouncing ? {
          duration: 0.82,
          ease: "easeInOut",
          repeat: 1,
          repeatDelay: 0
        } : {}}
        className="relative flex origin-bottom cursor-pointer items-center justify-center hover:brightness-110 active:brightness-95"
      >
        {id === "trash" ? (
          <div className="flex h-full w-full items-center justify-center">
            <div className={`relative flex h-[82%] w-[72%] items-center justify-center rounded-b-[12px] rounded-t-[7px] border bg-gradient-to-b shadow-[inset_0_1px_8px_rgba(255,255,255,0.45),0_8px_16px_rgba(0,0,0,0.3)] transition duration-200 group-hover:-translate-y-0.5 ${
              isTrashFull
                ? "border-white/50 from-white/78 to-sky-100/42 text-neutral-700"
                : "border-white/38 from-white/60 to-white/22 text-white/80"
            }`}>
              <div className="absolute -top-2 h-2 w-[82%] rounded-t-md border border-white/38 bg-white/58" />
              <div className="absolute inset-x-1 top-2 h-px bg-white/45" />
              <Trash2 className="h-[58%] w-[58%]" strokeWidth={1.65} />
            </div>
          </div>
        ) : (
          <div className="w-full h-full relative">
            <Image
              src={id === "journey" ? "/login-icon.jpeg" : `/icons/${imageName}.png`}
              alt={name}
              fill
              sizes="70px"
              className={`object-contain pointer-events-none drop-shadow-[0_8px_14px_rgba(0,0,0,0.34)] ${id === "journey" ? "rounded-full" : ""}`}
              unoptimized
            />
          </div>
        )}
      </motion.button>

      {/* Running App Indicator Dot */}
      {dockShowRunning && isRunning && (
        <div 
          className={`absolute -bottom-1.5 w-1.5 h-1.5 rounded-full transition-all duration-300 ${
            isFocused 
              ? "bg-white scale-110 shadow-[0_0_7px_rgba(255,255,255,0.9)]" 
              : "bg-white/80 scale-90"
          }`}
        />
      )}
    </div>
  );
};
