"use client";

import React, { useRef } from "react";
import Draggable from "react-draggable";
import { Resizable } from "react-resizable";
import { useWorkspaceStore } from "@/stores/workspace-store";
import { AppID } from "@/types";
import { X, Minus, Maximize2 } from "lucide-react";
import { motion, Variants } from "framer-motion";
import { APPS_REGISTRY } from "@/data/apps-registry";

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

  if (!win) return null;

  const isFocused = focusedWindowId === id;
  const isMaximized = win.isMaximized;
  const appMeta = APPS_REGISTRY[id];
  const viewportSize = typeof window === "undefined"
    ? { width: 1200, height: 800 }
    : { width: window.innerWidth, height: window.innerHeight };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleDrag = (e: any, data: { x: number; y: number }) => {
    updateWindowPosition(id, {
      x: Math.max(0, Math.min(data.x, viewportSize.width - win.size.width)),
      y: Math.max(28, Math.min(data.y, viewportSize.height - 72 - win.size.height)),
    });
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleResize = (e: any, { size }: { size: { width: number; height: number } }) => {
    updateWindowSize(id, {
      width: Math.max(appMeta.minWidth, size.width),
      height: Math.max(appMeta.minHeight, size.height),
    });
  };

  // Dimensions & bounds
  const width = isMaximized ? "100%" : `${win.size.width}px`;
  const height = isMaximized ? "calc(100vh - 28px - 72px)" : `${win.size.height}px`;

  const dockCenter = win.animationSource
    ? {
        x: win.animationSource.x + win.animationSource.width / 2,
        y: win.animationSource.y + win.animationSource.height / 2,
      }
    : null;

  const transformOrigin = dockCenter
    ? `${dockCenter.x}px ${dockCenter.y}px`
    : "50% 100%";

  const windowCenter = isMaximized
    ? { x: viewportSize.width / 2, y: (viewportSize.height - 72 + 28) / 2 }
    : {
        x: win.position.x + win.size.width / 2,
        y: win.position.y + win.size.height / 2,
      };

  const minimizeDelta = dockCenter
    ? {
        x: dockCenter.x - windowCenter.x,
        y: dockCenter.y - windowCenter.y,
      }
    : { x: 0, y: 120 };

  const dragBounds = {
    left: 0,
    top: 28,
    right: Math.max(0, viewportSize.width - win.size.width),
    bottom: Math.max(28, viewportSize.height - 72 - win.size.height),
  };

  const windowVariants: Variants = {
    hidden: {
      opacity: 0,
      scale: 0.08,
      x: minimizeDelta.x,
      y: 24,
      filter: "blur(10px)",
      borderRadius: 28,
      skewX: -5,
    },
    visible: {
      opacity: 1,
      scale: 1,
      x: 0,
      y: 0,
      filter: "blur(0px)",
      borderRadius: 12,
      skewX: 0,
      clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
      transition: {
        duration: 0.46,
        ease: [0.18, 0.86, 0.28, 1],
      }
    },
    minimized: {
      opacity: 0,
      scale: 0.06,
      x: minimizeDelta.x,
      y: minimizeDelta.y,
      filter: "blur(7px)",
      borderRadius: 32,
      skewX: minimizeDelta.x > 0 ? -8 : 8,
      clipPath: minimizeDelta.x > 0
        ? "polygon(0% 0%, 100% 18%, 100% 100%, 0% 78%)"
        : "polygon(0% 18%, 100% 0%, 100% 78%, 0% 100%)",
      transition: {
        duration: 0.54,
        ease: [0.16, 0.9, 0.22, 1],
      }
    },
    exit: {
      opacity: 0,
      scale: 0.08,
      x: minimizeDelta.x,
      y: minimizeDelta.y,
      filter: "blur(8px)",
      borderRadius: 32,
      skewX: minimizeDelta.x > 0 ? -6 : 6,
      transition: {
        duration: 0.3,
        ease: [0.55, 0, 1, 0.45]
      }
    }
  };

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
      } flex flex-col bg-white/72 dark:bg-neutral-950/62 backdrop-blur-2xl backdrop-saturate-200 border ${
        isFocused 
          ? "border-white/34 shadow-[0_25px_60px_rgba(0,0,0,0.35)]" 
          : "border-white/18 shadow-[0_18px_45px_rgba(0,0,0,0.24)]"
      } rounded-xl overflow-hidden select-none transition-all duration-200 hover:shadow-[0_28px_66px_rgba(0,0,0,0.38)]`}
      onClick={() => focusApp(id)}
    >
      {/* Title Bar */}
      <div
        className="window-handle flex items-center justify-between px-4 py-2.5 bg-white/34 dark:bg-white/6 border-b border-white/16 cursor-default h-10 select-none"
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
        <div className="text-xs font-semibold text-neutral-700 dark:text-white/58 select-none">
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

  return (
    <motion.div
      initial="hidden"
      animate={win.isMinimized ? "minimized" : "visible"}
      exit="exit"
      variants={windowVariants}
      className="fixed inset-0 pointer-events-none z-10"
      style={{ zIndex: win.zIndex, transformOrigin }}
    >
      <div className="pointer-events-auto w-full h-full relative">
        {isMaximized ? (
          windowContent
        ) : (
          <Draggable
            nodeRef={nodeRef}
            handle=".window-handle"
            position={win.position}
            onDrag={handleDrag}
            onStart={() => focusApp(id)}
            bounds={dragBounds}
          >
            <Resizable
              width={win.size.width}
              height={win.size.height}
              onResize={handleResize}
              minConstraints={[appMeta.minWidth, appMeta.minHeight]}
              maxConstraints={[1200, 900]}
              handle={
                <div className="absolute right-0 bottom-0 w-4 h-4 cursor-se-resize z-50 bg-gradient-to-br from-transparent to-neutral-400/30 dark:to-neutral-600/20 rounded-br-xl" />
              }
            >
              {windowContent}
            </Resizable>
          </Draggable>
        )}
      </div>
    </motion.div>
  );
};
