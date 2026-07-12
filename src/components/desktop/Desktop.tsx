"use client";

import React, { useState, useEffect } from "react";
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

export const Desktop: React.FC = () => {
  const { 
    theme, openApp, spotlightOpen, setSpotlightOpen,
    commandPaletteOpen, setCommandPaletteOpen,
    focusedWindowId, closeApp, minimizeApp
  } = useWorkspaceStore();

  const [contextMenu, setContextMenu] = useState<{ x: number; y: number } | null>(null);

  // Handle right-click context menu
  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    setContextMenu({ x: e.clientX, y: e.clientY });
  };

  const handleCloseContextMenu = () => {
    setContextMenu(null);
  };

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

      // Finder: Cmd + F
      if (isCmdOrCtrl && e.key.toLowerCase() === "f") {
        e.preventDefault();
        openApp("finder");
      }

      // Close Window: Cmd + W
      if (isCmdOrCtrl && e.key.toLowerCase() === "w") {
        if (focusedWindowId) {
          e.preventDefault();
          closeApp(focusedWindowId);
        }
      }

      // Minimize Window: Cmd + M
      if (isCmdOrCtrl && e.key.toLowerCase() === "m") {
        if (focusedWindowId) {
          e.preventDefault();
          minimizeApp(focusedWindowId);
        }
      }

      // Escape key to close search overlays
      if (e.key === "Escape") {
        setSpotlightOpen(false);
        setCommandPaletteOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [spotlightOpen, commandPaletteOpen, focusedWindowId, openApp, closeApp, minimizeApp, setSpotlightOpen, setCommandPaletteOpen]);

  // Apply root theme class for Tailwind compatibility
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [theme]);

  return (
    <div
      onContextMenu={handleContextMenu}
      onClick={handleCloseContextMenu}
      className="relative w-screen h-screen overflow-hidden select-none bg-slate-950 text-neutral-800 dark:text-neutral-200"
    >
      {/* Background Wallpaper */}
      <Wallpaper />

      {/* Top Menu Bar */}
      <MenuBar />

      {/* Main Desktop Grid Workspace Area */}
      <div className="relative w-full h-[calc(100vh-28px)] top-7 select-none">
        {/* Desktop Widgets */}
        <DesktopWidgets />

        {/* Desktop Shortcut Icons */}
        <DesktopIcons />

        {/* Floating Draggable App Windows */}
        <WindowManager />
      </div>

      {/* Bottom Dock Application Launcher */}
      <Dock />

      {/* Overlay Search systems */}
      <SpotlightSearch />
      <CommandPalette />
      <NotificationCenter />

      {/* Right Click Menu */}
      {contextMenu && (
        <ContextMenu
          x={contextMenu.x}
          y={contextMenu.y}
          onClose={handleCloseContextMenu}
        />
      )}
    </div>
  );
};
