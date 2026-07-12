"use client";

import React, { useRef } from "react";
import Draggable from "react-draggable";
import { Resizable } from "react-resizable";
import { useWorkspaceStore } from "@/stores/workspace-store";
import { AppID } from "@/types";
import { X, Minus, Maximize2 } from "lucide-react";
import { motion, Variants } from "framer-motion";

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
  const height = isMaximized ? "calc(100vh - 28px - 72px)" : `${win.size.height}px`;

  const windowVariants: Variants = {
    hidden: {
      opacity: 0,
      scale: 0.96,
      y: 0,
    },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 30,
      }
    },
    minimized: {
      opacity: 0,
      scale: 0.05,
      y: 450,
      transition: {
        type: "spring",
        stiffness: 280,
        damping: 26,
      }
    },
    exit: {
      opacity: 0,
      scale: 0.96,
      y: 0,
      transition: {
        duration: 0.15,
        ease: "easeOut"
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
          ? "border-white/34 shadow-[0_26px_80px_rgba(0,0,0,0.42)]" 
          : "border-white/18 shadow-[0_18px_55px_rgba(0,0,0,0.28)]"
      } rounded-xl overflow-hidden select-none transition-all duration-200 hover:shadow-[0_28px_86px_rgba(0,0,0,0.46)]`}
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
      style={{ zIndex: win.zIndex }}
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
            bounds={{ top: 28, left: -200, right: 1200, bottom: 800 }}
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
        )}
      </div>
    </motion.div>
  );
};
