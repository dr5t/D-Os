"use client";

import React from "react";
import { useWorkspaceStore } from "@/stores/workspace-store";
import { Folder, Settings, RefreshCw, Moon, Sun, Trash2 } from "lucide-react";

interface ContextMenuProps {
  x: number;
  y: number;
  onClose: () => void;
}

export const ContextMenu: React.FC<ContextMenuProps> = ({ x, y, onClose }) => {
  const { openApp, theme, setTheme, setWallpaper, restartWorkspace, windows, closeApp } = useWorkspaceStore();

  const handleAction = (action: () => void) => {
    action();
    onClose();
  };

  const cycleWallpaper = () => {
    const wallKeys = ["coding", "gaming", "college", "minimal", "dynamic"];
    const current = useWorkspaceStore.getState().wallpaper;
    const nextIdx = (wallKeys.indexOf(current) + 1) % wallKeys.length;
    setWallpaper(wallKeys[nextIdx]);
  };

  const closeAll = () => {
    windows.forEach((win) => {
      if (win.isOpen) closeApp(win.id);
    });
  };

  return (
    <div
      style={{ top: y, left: x }}
      className="absolute bg-white/70 dark:bg-[#1a1a24]/80 backdrop-blur-xl border border-neutral-200 dark:border-neutral-800 rounded-lg shadow-2xl py-1 z-50 w-52 text-neutral-800 dark:text-neutral-200 text-xs font-semibold select-none animate-in fade-in zoom-in-95 duration-100"
    >
      <button
        onClick={() => handleAction(() => openApp("finder"))}
        className="w-full text-left px-3 py-1.5 hover:bg-indigo-600 hover:text-white transition-colors flex items-center gap-2 cursor-pointer"
      >
        <Folder className="w-3.5 h-3.5" />
        <span>Open Finder</span>
      </button>

      <button
        onClick={() => handleAction(() => openApp("settings"))}
        className="w-full text-left px-3 py-1.5 hover:bg-indigo-600 hover:text-white transition-colors flex items-center gap-2 cursor-pointer"
      >
        <Settings className="w-3.5 h-3.5" />
        <span>System Settings</span>
      </button>

      <button
        onClick={() => handleAction(cycleWallpaper)}
        className="w-full text-left px-3 py-1.5 hover:bg-indigo-600 hover:text-white transition-colors flex items-center gap-2 cursor-pointer"
      >
        <RefreshCw className="w-3.5 h-3.5" />
        <span>Next Wallpaper</span>
      </button>

      <button
        onClick={() => handleAction(() => setTheme(theme === "dark" ? "light" : "dark"))}
        className="w-full text-left px-3 py-1.5 hover:bg-indigo-600 hover:text-white transition-colors flex items-center gap-2 cursor-pointer"
      >
        {theme === "dark" ? (
          <>
            <Sun className="w-3.5 h-3.5" />
            <span>Switch to Light Mode</span>
          </>
        ) : (
          <>
            <Moon className="w-3.5 h-3.5" />
            <span>Switch to Dark Mode</span>
          </>
        )}
      </button>

      <div className="my-1 border-t border-neutral-200 dark:border-neutral-800" />

      <button
        onClick={() => handleAction(closeAll)}
        className="w-full text-left px-3 py-1.5 hover:bg-indigo-600 hover:text-white transition-colors flex items-center gap-2 cursor-pointer text-red-500 hover:text-white"
      >
        <Trash2 className="w-3.5 h-3.5" />
        <span>Close All Windows</span>
      </button>

      <button
        onClick={() => handleAction(() => restartWorkspace())}
        className="w-full text-left px-3 py-1.5 hover:bg-indigo-600 hover:text-white transition-colors flex items-center gap-2 cursor-pointer"
      >
        <RefreshCw className="w-3.5 h-3.5" />
        <span>Restart Workspace</span>
      </button>
    </div>
  );
};
