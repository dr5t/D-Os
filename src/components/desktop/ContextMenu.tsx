import React from "react";
import { useWorkspaceStore } from "@/stores/workspace-store";

interface ContextMenuProps {
  x: number;
  y: number;
  onClose: () => void;
}

export const ContextMenu: React.FC<ContextMenuProps> = ({ x, y, onClose }) => {
  const { openApp, desktopWidgetsEnabled, setDesktopWidgetsEnabled } = useWorkspaceStore();

  const handleAction = (action: () => void) => {
    action();
    onClose();
  };

  return (
    <div
      style={{ top: Math.min(y, window.innerHeight - 250), left: Math.min(x, window.innerWidth - 220) }}
      className="absolute bg-[#e5e5e5]/80 dark:bg-[#1e1e1e]/80 backdrop-blur-2xl border border-black/10 dark:border-white/10 rounded-[6px] shadow-2xl py-1 z-50 w-[220px] text-black dark:text-white text-[13px] font-medium select-none animate-in fade-in zoom-in-95 duration-100"
    >
      <div className="px-1.5 py-0.5">
        <button
          onClick={() => handleAction(() => {})}
          className="w-full text-left px-2.5 py-1 hover:bg-[#0058d0] hover:text-white rounded-[4px] transition-none cursor-default"
        >
          New Folder
        </button>
      </div>

      <div className="h-[1px] bg-black/10 dark:bg-white/10 my-0.5 mx-3" />

      <div className="px-1.5 py-0.5">
        <button
          onClick={() => handleAction(() => {})}
          className="w-full text-left px-2.5 py-1 hover:bg-[#0058d0] hover:text-white rounded-[4px] transition-none cursor-default opacity-50"
        >
          Get Info
        </button>
        <button
          onClick={() => handleAction(() => openApp("settings"))}
          className="w-full text-left px-2.5 py-1 hover:bg-[#0058d0] hover:text-white rounded-[4px] transition-none cursor-default"
        >
          Change Desktop Background...
        </button>
      </div>

      <div className="h-[1px] bg-black/10 dark:bg-white/10 my-0.5 mx-3" />

      <div className="px-1.5 py-0.5">
        <button
          onClick={() => handleAction(() => {})}
          className="w-full text-left px-2.5 py-1 hover:bg-[#0058d0] hover:text-white rounded-[4px] transition-none cursor-default"
        >
          Use Stacks
        </button>
        <button
          onClick={() => handleAction(() => {})}
          className="w-full text-left px-2.5 py-1 hover:bg-[#0058d0] hover:text-white rounded-[4px] transition-none cursor-default"
        >
          Sort By
        </button>
        <button
          onClick={() => handleAction(() => {})}
          className="w-full text-left px-2.5 py-1 hover:bg-[#0058d0] hover:text-white rounded-[4px] transition-none cursor-default opacity-50"
        >
          Clean Up
        </button>
        <button
          onClick={() => handleAction(() => {})}
          className="w-full text-left px-2.5 py-1 hover:bg-[#0058d0] hover:text-white rounded-[4px] transition-none cursor-default opacity-50"
        >
          Clean Up By
        </button>
      </div>

      <div className="h-[1px] bg-black/10 dark:bg-white/10 my-0.5 mx-3" />

      <div className="px-1.5 py-0.5">
        <button
          onClick={() => handleAction(() => setDesktopWidgetsEnabled(!desktopWidgetsEnabled))}
          className="w-full text-left px-2.5 py-1 hover:bg-[#0058d0] hover:text-white rounded-[4px] transition-none cursor-default"
        >
          {desktopWidgetsEnabled ? "Hide Desktop Widgets" : "Show Desktop Widgets"}
        </button>
      </div>
    </div>
  );
};
