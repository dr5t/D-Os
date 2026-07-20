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
  mcTransform?: { x: number; y: number; scale: number };
}

export const Window: React.FC<WindowProps> = ({ id, title, children, mcTransform }) => {
  const {
    windows,
    missionControlOpen,
    setMissionControlOpen,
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
  const [isDragging, setIsDragging] = React.useState(false);

  if (!win) return null;

  const isFocused = focusedWindowId === id;
  const isMaximized = win.isMaximized;
  const appMeta = APPS_REGISTRY[id];
  if (!appMeta) return null;
  const viewportSize = typeof window === "undefined"
    ? { width: 1200, height: 800 }
    : { width: window.innerWidth, height: window.innerHeight };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleDrag = (e: any, data: { x: number; y: number }) => {
    if (missionControlOpen) return;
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
    missionControl: mcTransform ? {
      opacity: 1,
      scale: mcTransform.scale,
      x: mcTransform.x - win.position.x,
      y: mcTransform.y - win.position.y,
      filter: "blur(0px)",
      borderRadius: 16,
      skewX: 0,
      clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
      transition: {
        duration: 0.45,
        ease: [0.25, 1, 0.5, 1],
      }
    } : {},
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

  let shadowClass = "shadow-[inset_0_0_0_1px_rgba(255,255,255,0.12),0_0_0_1px_rgba(255,255,255,0.08),0_18px_45px_rgba(0,0,0,0.24)]";
  if (isDragging) {
    shadowClass = "shadow-[inset_0_0_0_1px_rgba(255,255,255,0.12),0_0_0_1px_rgba(255,255,255,0.08),0_35px_100px_rgba(0,0,0,0.55)]";
  } else if (isFocused) {
    shadowClass = "shadow-[inset_0_0_0_1px_rgba(255,255,255,0.12),0_0_0_1px_rgba(255,255,255,0.08),0_25px_80px_rgba(0,0,0,0.45)]";
  }

  const windowContent = (
    <div
      aria-label={title}
      ref={nodeRef}
      style={{
        width: isMaximized ? "100vw" : width,
        height: isMaximized ? "calc(100vh - 28px - 70px)" : height,
      }}
      className={`flex flex-col ${
        id === "finder"
          ? "bg-[rgba(16,24,40,0.45)] backdrop-blur-[40px] shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_30px_80px_rgba(0,0,0,0.45)] border border-white/12 rounded-[18px] saturate-[1.8]"
          : `bg-white/70 dark:bg-[rgba(30,30,35,0.55)] backdrop-blur-[40px] ${shadowClass} rounded-xl hover:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.12),0_0_0_1px_rgba(255,255,255,0.08),0_28px_66px_rgba(0,0,0,0.38)]`
      } ${!isFocused && !isMaximized ? "opacity-[0.98] brightness-95" : ""} overflow-hidden select-none transition-all duration-200`}
      onClick={() => {
        if (missionControlOpen) setMissionControlOpen(false);
        focusApp(id);
      }}
    >
      {/* Title Bar */}
      {!appMeta.hideTitleBar && (
        <div
          className="handle flex items-center justify-between px-4 bg-white/34 dark:bg-white/6 border-b border-neutral-200/30 dark:border-white/6 cursor-default h-9 select-none"
          onDoubleClick={() => !missionControlOpen && maximizeApp(id)}
        >
          {/* Traffic Light Buttons */}
          <div className="flex items-center gap-2 group/traffic">
            <button
              onClick={(e) => {
                e.stopPropagation();
                closeApp(id);
              }}
              className="w-3 h-3 rounded-full bg-rose-500 hover:bg-rose-600 flex items-center justify-center text-rose-950 font-bold border border-rose-600/30 cursor-pointer"
            >
              <X className="w-2 h-2 opacity-0 group-hover/traffic:opacity-100 transition-opacity" />
            </button>
            
            <button
              onClick={(e) => {
                e.stopPropagation();
                minimizeApp(id);
              }}
              className="w-3 h-3 rounded-full bg-amber-500 hover:bg-amber-600 flex items-center justify-center text-amber-950 font-bold border border-amber-600/30 cursor-pointer"
            >
              <Minus className="w-2 h-2 opacity-0 group-hover/traffic:opacity-100 transition-opacity" />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                maximizeApp(id);
              }}
              className="w-3 h-3 rounded-full bg-emerald-500 hover:bg-emerald-600 flex items-center justify-center text-emerald-950 font-bold border border-emerald-600/30 cursor-pointer"
            >
              <Maximize2 className="w-1.5 h-1.5 opacity-0 group-hover/traffic:opacity-100 transition-opacity" />
            </button>
          </div>

          {/* Window Title */}
          <div className="text-[13px] font-medium text-neutral-700 dark:text-white/58 select-none">
            {title}
          </div>

          {/* Spacer to balance traffic lights */}
          <div className="w-12" />
        </div>
      )}

      {/* Main Window Content */}
      <div className="flex-1 overflow-auto text-neutral-800 dark:text-neutral-200">
        {children}
      </div>
    </div>
  );

  return (
    <motion.div
      layout
      variants={windowVariants}
      initial="hidden"
      animate={missionControlOpen ? "missionControl" : (win.isMinimized ? "minimized" : "visible")}
      exit="exit"
      style={{
        position: "absolute",
        left: isMaximized && !missionControlOpen ? 0 : win.position.x,
        top: isMaximized && !missionControlOpen ? 28 : win.position.y,
        width: isMaximized && !missionControlOpen ? "100vw" : width,
        height: isMaximized && !missionControlOpen ? "calc(100vh - 28px - 70px)" : height,
        transformOrigin,
        pointerEvents: missionControlOpen || win.isMinimized ? "none" : "auto",
        zIndex: missionControlOpen ? win.zIndex : (isFocused ? 50 : win.zIndex),
      }}
    >
      <div className="w-full h-full relative">
        <Draggable
          nodeRef={nodeRef}
          handle=".handle"
          position={isMaximized && !missionControlOpen ? { x: 0, y: 0 } : win.position}
          onDrag={handleDrag}
          onStart={(e) => {
            focusApp(id);
            if (isMaximized) {
              maximizeApp(id);
              // Calculate rough position to snap to mouse
              const evt = (e as MouseEvent | TouchEvent);
              const mouseX = (evt as MouseEvent).clientX ?? (evt as TouchEvent).touches?.[0]?.clientX ?? viewportSize.width / 2;
              updateWindowPosition(id, {
                x: Math.max(0, mouseX - win.size.width / 2),
                y: 28,
              });
            } else {
              setIsDragging(true);
            }
          }}
          onStop={() => setIsDragging(false)}
          bounds={dragBounds}
          disabled={missionControlOpen}
        >
          <Resizable
            width={win.size.width}
            height={win.size.height}
            onResize={handleResize}
            minConstraints={[appMeta.minWidth, appMeta.minHeight]}
            maxConstraints={[1200, 900]}
            resizeHandles={['s', 'w', 'e', 'n', 'sw', 'nw', 'se', 'ne']}
            handle={(handleAxis: React.ReactNode, ref: React.Ref<HTMLDivElement>) => {
              if (typeof handleAxis !== "string") return <div ref={ref} />;
              const cursorMap: Record<string, string> = {
                s: "cursor-s-resize w-full h-2 bottom-0 left-0",
                w: "cursor-w-resize w-2 h-full top-0 left-0",
                e: "cursor-e-resize w-2 h-full top-0 right-0",
                n: "cursor-n-resize w-full h-2 top-0 left-0",
                sw: "cursor-sw-resize w-4 h-4 bottom-0 left-0 z-50",
                nw: "cursor-nw-resize w-4 h-4 top-0 left-0 z-50",
                se: "cursor-se-resize w-4 h-4 bottom-0 right-0 z-50",
                ne: "cursor-ne-resize w-4 h-4 top-0 right-0 z-50",
              };
              return (
                <div 
                  ref={ref} 
                  className={`absolute ${cursorMap[handleAxis]} hover:bg-white/5 active:bg-white/10`} 
                />
              );
            }}
          >
            <div className={missionControlOpen ? "pointer-events-auto" : ""}>
              {windowContent}
            </div>
          </Resizable>
        </Draggable>
      </div>
    </motion.div>
  );
};
