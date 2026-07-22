"use client";

import React, { useCallback, useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useWorkspaceStore } from "@/stores/workspace-store";
import { MenuBar } from "./MenuBar";
import { Wallpaper } from "./Wallpaper";
import { DesktopIcons } from "./DesktopIcons";
import { DesktopWidgets } from "./DesktopWidgets";
import { WindowManager } from "./WindowManager";
import { Dock } from "./Dock";
import { ContextMenu } from "./ContextMenu";
import { SpotlightSearch } from "../overlays/SpotlightSearch";
import { CommandPalette } from "../overlays/CommandPalette";
import { NotificationCenter } from "../overlays/NotificationCenter";
import { ControlCenter } from "../overlays/ControlCenter";

export const Desktop: React.FC = () => {
  const { 
    theme, openApp, spotlightOpen, setSpotlightOpen,
    commandPaletteOpen, setCommandPaletteOpen,
    missionControlOpen, setMissionControlOpen,
    focusedWindowId, closeApp, minimizeApp, performanceMode, cycleFocus, addNotification
  } = useWorkspaceStore();
  const desktopWidgetsEnabled = useWorkspaceStore((state) => state.desktopWidgetsEnabled);

  const [contextMenu, setContextMenu] = useState<{ x: number; y: number } | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [toastDuration, setToastDuration] = useState(2600);

  // Handle right-click context menu
  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    setContextMenu({ x: e.clientX, y: e.clientY });
  };

  const handleCloseContextMenu = () => {
    setContextMenu(null);
  };

  const showToast = useCallback((message: string, duration = 2600) => {
    setToast(message);
    setToastDuration(duration);
  }, []);

  const getFullscreenElement = useCallback(() => {
    return document.fullscreenElement
      || ((document as Document & { webkitFullscreenElement?: Element | null }).webkitFullscreenElement ?? null);
  }, []);

  const toggleFullscreen = useCallback(async () => {
    try {
      if (getFullscreenElement()) {
        if (document.exitFullscreen) {
          await document.exitFullscreen();
        } else {
          await (document as Document & { webkitExitFullscreen?: () => Promise<void> | void }).webkitExitFullscreen?.();
        }
        showToast("Exited Full Screen Mode");
      } else {
        const root = document.documentElement as HTMLElement & {
          webkitRequestFullscreen?: () => Promise<void> | void;
        };
        if (root.requestFullscreen) {
          await root.requestFullscreen();
        } else {
          await root.webkitRequestFullscreen?.();
        }
        showToast("Entered Full Screen Mode");
      }
    } catch (error) {
      console.warn("Fullscreen toggle failed:", error);
    }
  }, [getFullscreenElement, showToast]);

  useEffect(() => {
    const syncFullscreenState = () => {
      setIsFullscreen(Boolean(getFullscreenElement()));
    };

    document.addEventListener("fullscreenchange", syncFullscreenState);
    document.addEventListener("webkitfullscreenchange", syncFullscreenState);
    syncFullscreenState();

    return () => {
      document.removeEventListener("fullscreenchange", syncFullscreenState);
      document.removeEventListener("webkitfullscreenchange", syncFullscreenState);
    };
  }, [getFullscreenElement]);

  useEffect(() => {
    if (isFullscreen) return;
    const storageKey = "portfolio-fullscreen-reminder-shown";
    if (window.sessionStorage.getItem(storageKey)) return;
    window.sessionStorage.setItem(storageKey, "true");

    const timer = window.setTimeout(() => {
      if (!getFullscreenElement()) {
        showToast("For the best experience, press ⌘ + F to enter Full Screen", 5000);
      }
    }, 900);

    return () => window.clearTimeout(timer);
  }, [getFullscreenElement, isFullscreen, showToast]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), toastDuration);
    return () => window.clearTimeout(timer);
  }, [toast, toastDuration]);

  // Keyboard Shortcuts Hook equivalents
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const isCmdOrCtrl = e.metaKey || e.ctrlKey;
      
      // Spotlight: Cmd + Space
      if (isCmdOrCtrl && e.key === " ") {
        e.preventDefault();
        setSpotlightOpen(!spotlightOpen);
      }
      
      // Command Palette: Cmd + K
      if (isCmdOrCtrl && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandPaletteOpen(!commandPaletteOpen);
      }
      
      // Settings: Cmd + ,
      if (isCmdOrCtrl && e.key === ",") {
        e.preventDefault();
        openApp("settings");
      }

      // Full Screen: Cmd + F
      if (isCmdOrCtrl && e.key.toLowerCase() === "f") {
        e.preventDefault();
        toggleFullscreen();
      }
      
      // Developer Mode: Cmd + Shift + D
      if (isCmdOrCtrl && e.shiftKey && e.key.toLowerCase() === "d") {
        e.preventDefault();
        addNotification("Developer Mode Activated", "You triggered the developer mode shortcut.");
      }
      
      // Recruiter Mode: Cmd + Shift + R
      if (isCmdOrCtrl && e.shiftKey && e.key.toLowerCase() === "r") {
        e.preventDefault();
        addNotification("Recruiter Mode Activated", "You triggered the recruiter mode shortcut.");
      }

      // Close Window: Cmd + W
      if (isCmdOrCtrl && !e.shiftKey && e.key.toLowerCase() === "w") {
        if (focusedWindowId) {
          e.preventDefault();
          closeApp(focusedWindowId);
        }
      }

      // Quit App: Cmd + Q
      if (isCmdOrCtrl && !e.shiftKey && e.key.toLowerCase() === "q") {
        if (focusedWindowId) {
          e.preventDefault();
          closeApp(focusedWindowId); // Quit essentially closes it for now
        }
      }

      // Minimize Window: Cmd + M
      if (isCmdOrCtrl && !e.shiftKey && e.key.toLowerCase() === "m") {
        if (focusedWindowId) {
          e.preventDefault();
          minimizeApp(focusedWindowId);
        }
      }
      
      // Cycle Apps: Cmd + Tab
      if (isCmdOrCtrl && e.key === "Tab") {
        e.preventDefault();
        cycleFocus();
      }

      // Escape key to close search overlays and mission control
      if (e.key === "Escape") {
        setSpotlightOpen(false);
        setCommandPaletteOpen(false);
        setMissionControlOpen(false);
      }

      // Mission Control: F3 or Control + Up
      if (e.key === "F3" || (e.ctrlKey && e.key === "ArrowUp")) {
        e.preventDefault();
        setMissionControlOpen(!missionControlOpen);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [spotlightOpen, commandPaletteOpen, missionControlOpen, focusedWindowId, openApp, closeApp, minimizeApp, setSpotlightOpen, setCommandPaletteOpen, setMissionControlOpen, toggleFullscreen, cycleFocus, addNotification]);

  // Apply root theme class for Tailwind compatibility and performance mode
  useEffect(() => {
    const root = window.document.documentElement;
    
    // Clear all existing theme classes
    root.classList.remove("dark", "theme-midnight", "theme-black");

    if (theme === "dark") {
      root.classList.add("dark");
    } else if (theme === "midnight") {
      root.classList.add("dark", "theme-midnight");
    } else if (theme === "black") {
      root.classList.add("dark", "theme-black");
    } else if (theme === "auto") {
      if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        root.classList.add("dark");
      }
    }

    if (performanceMode === "performance") {
      root.classList.add("reduce-motion");
    } else {
      root.classList.remove("reduce-motion");
    }
  }, [theme, performanceMode]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      onContextMenu={handleContextMenu}
      onClick={handleCloseContextMenu}
      className="relative w-screen h-screen overflow-hidden select-none bg-black text-neutral-800 dark:text-neutral-200"
    >
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
      >
        <MenuBar
          isFullscreen={isFullscreen}
          onToggleFullscreen={toggleFullscreen}
        />
      </motion.div>

      {/* Desktop Background & Icons */}
      <div 
        className={`absolute inset-0 z-0 transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] ${
          missionControlOpen ? "scale-[1.02] blur-md brightness-50" : ""
        }`}
        onClick={handleCloseContextMenu}
      >
        <Wallpaper />
        {desktopWidgetsEnabled && <DesktopWidgets />}
        <DesktopIcons />
      </div>

      {/* Mission Control Overlay Click Handler */}
      {missionControlOpen && (
        <div 
          className="absolute inset-0 z-10" 
          onClick={() => setMissionControlOpen(false)} 
        />
      )}

      {/* Windows Layer */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        <WindowManager />
      </div>

      <Dock />

      {/* Overlay Search & Control systems */}
      <SpotlightSearch />
      <CommandPalette />
      <NotificationCenter />
      <ControlCenter />

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="fixed top-11 left-0 right-0 z-50 flex justify-center pointer-events-none"
          >
            <div className="rounded-full border border-white/20 bg-neutral-950/62 px-4 py-2 text-xs font-semibold text-white shadow-[0_16px_45px_rgba(0,0,0,0.34)] backdrop-blur-2xl">
              {toast}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Right Click Menu */}
      {contextMenu && (
        <ContextMenu
          x={contextMenu.x}
          y={contextMenu.y}
          onClose={handleCloseContextMenu}
        />
      )}
    </motion.div>
  );
};
