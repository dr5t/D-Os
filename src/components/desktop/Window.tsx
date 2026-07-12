"use client";

import React, { useRef } from "react";
import Draggable from "react-draggable";
import { Resizable } from "react-resizable";
import { useWorkspaceStore } from "@/stores/workspace-store";
import { AppID } from "@/types";
import { X, Minus, Maximize2 } from "lucide-react";

// Import react-resizable styles inline or handle via Tailwind classes
// react-resizable usually appends a handle button. We style it.

interface WindowProps {
  id: AppID;
  title: string;
  children: React.ReactNode;
}

export const Window: React.FC<WindowProps> = ({ id, title, children }) => {
  const {
    windows,
    focusedWindowId,
    focusApp,
    closeApp,
    minimizeApp,
    maximizeApp,
    updateWindowPosition,
    updateWindowSize
  } = useWorkspaceStore();

  const win = windows.find((w) => w.id === id);
  const nodeRef = useRef<HTMLDivElement>(null);

  if (!win || !win.isOpen || win.isMinimized) return null;

  const isFocused = focusedWindowId === id;
  const isMaximized = win.isMaximized;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleDrag = (e: any, data: { x: number; y: number }) => {
    updateWindowPosition(id, { x: data.x, y: data.y });
  };

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleResize = (e: any, { size }: { size: { width: number; height: number } }) => {
    updateWindowSize(id, { width: size.width, height: size.height });
  };

  // Dimensions & bounds
  const width = isMaximized ? "100%" : `${win.size.width}px`;
  const height = isMaximized ? "calc(100vh - 28px - 72px)" : `${win.size.height}px`; // subtract MenuBar(28px) and Dock(72px)
  
  const windowContent = (
    <div
      ref={nodeRef}
      style={{
        width: isMaximized ? "100vw" : width,
        height: isMaximized ? "calc(100vh - 28px - 70px)" : height,
        zIndex: win.zIndex,
      }}
      className={`fixed ${
        isMaximized ? "top-7 left-0" : ""
      } flex flex-col bg-white/80 dark:bg-[#1a1a24]/85 backdrop-blur-xl border ${
        isFocused 
          ? "border-neutral-300 dark:border-neutral-700/80 shadow-2xl" 
          : "border-neutral-200/60 dark:border-neutral-800/60 shadow-lg"
      } rounded-xl overflow-hidden select-none transition-shadow duration-200`}
      onClick={() => focusApp(id)}
    >
      {/* Title Bar */}
      <div
        className="window-handle flex items-center justify-between px-4 py-2.5 bg-neutral-200/50 dark:bg-neutral-900/60 border-b border-neutral-300/30 dark:border-neutral-800/40 cursor-default h-10 select-none"
        onDoubleClick={() => maximizeApp(id)}
      >
        {/* Traffic Light Buttons */}
        <div className="flex items-center gap-2 group/traffic">
          <button
            onClick={(e) => {
              e.stopPropagation();
              closeApp(id);
            }}
            className="w-3.5 h-3.5 rounded-full bg-rose-500 hover:bg-rose-600 flex items-center justify-center text-rose-950 font-bold border border-rose-600/30 cursor-pointer"
          >
            <X className="w-2.5 h-2.5 opacity-0 group-hover/traffic:opacity-100 transition-opacity" />
          </button>
          
          <button
            onClick={(e) => {
              e.stopPropagation();
              minimizeApp(id);
            }}
            className="w-3.5 h-3.5 rounded-full bg-amber-500 hover:bg-amber-600 flex items-center justify-center text-amber-950 font-bold border border-amber-600/30 cursor-pointer"
          >
            <Minus className="w-2.5 h-2.5 opacity-0 group-hover/traffic:opacity-100 transition-opacity" />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              maximizeApp(id);
            }}
            className="w-3.5 h-3.5 rounded-full bg-emerald-500 hover:bg-emerald-600 flex items-center justify-center text-emerald-950 font-bold border border-emerald-600/30 cursor-pointer"
          >
            <Maximize2 className="w-2 h-2 opacity-0 group-hover/traffic:opacity-100 transition-opacity" />
          </button>
        </div>

        {/* Window Title */}
        <div className="text-xs font-semibold text-neutral-600 dark:text-neutral-400 select-none">
          {title}
        </div>

        {/* Spacer to balance traffic lights */}
        <div className="w-14" />
      </div>

      {/* Main Window Content */}
      <div className="flex-1 overflow-auto text-neutral-800 dark:text-neutral-200">
        {children}
      </div>
    </div>
  );

  // If maximized, we disable dragging and resizing
  if (isMaximized) {
    return windowContent;
  }

  return (
    <Draggable
      nodeRef={nodeRef}
      handle=".window-handle"
      position={win.position}
      onDrag={handleDrag}
      onStart={() => focusApp(id)}
      bounds={{ top: 28, left: -200, right: 1200, bottom: 800 }} // basic safety bounds
    >
      <Resizable
        width={win.size.width}
        height={win.size.height}
        onResize={handleResize}
        minConstraints={[400, 300]}
        maxConstraints={[1200, 900]}
        handle={
          <div className="absolute right-0 bottom-0 w-4 h-4 cursor-se-resize z-50 bg-gradient-to-br from-transparent to-neutral-400/30 dark:to-neutral-600/20 rounded-br-xl" />
        }
      >
        {windowContent}
      </Resizable>
    </Draggable>
  );
};
