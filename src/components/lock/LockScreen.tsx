"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useWorkspaceStore } from "@/stores/workspace-store";
import { DLogo } from "../boot/DLogo";

export const LockScreen: React.FC = () => {
  const setPhase = useWorkspaceStore((state) => state.setPhase);
  const [time, setTime] = useState("");
  const [date, setDate] = useState("");
  const [isMounted, setIsMounted] = useState(false);
  const [unlocked, setUnlocked] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsMounted(true);
    
    const updateTimeAndDate = () => {
      const now = new Date();
      
      // Format time with seconds: 12-hour or 24-hour style
      const formattedTime = now.toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      });
      setTime(formattedTime);

      // Format date: Sunday, July 12
      const formattedDate = now.toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
      });
      setDate(formattedDate);
    };

    updateTimeAndDate();
    const interval = setInterval(updateTimeAndDate, 1000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    // Unlock on Space or Enter keypresses
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
    // eslint-disable-next-line react-hooks/immutability
        triggerUnlock();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const triggerUnlock = () => {
    setUnlocked(true);
    // Trigger desktop transition after exit animation completes
    setTimeout(() => {
      setPhase("desktop");
    }, 500);
  };

  if (!isMounted) return null;

  return (
    <AnimatePresence>
      {!unlocked && (
        <motion.div
          initial={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: "-100%" }}
          transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
          onClick={triggerUnlock}
          className="fixed inset-0 z-40 flex flex-col items-center justify-between py-16 px-4 bg-gradient-to-br from-indigo-900 via-purple-950 to-slate-950 text-white select-none cursor-pointer"
        >
          {/* Top Section: Date and Time */}
          <div className="flex flex-col items-center mt-10">
            <motion.p
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 0.9 }}
              transition={{ duration: 0.8 }}
              className="text-lg md:text-xl font-medium tracking-wide uppercase text-indigo-200"
            >
              {date}
            </motion.p>
            <motion.h1
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1, duration: 0.8 }}
              className="text-6xl md:text-8xl font-thin tracking-tighter mt-2 text-white tabular-nums drop-shadow-md"
            >
              {time}
            </motion.h1>
          </div>

          {/* Middle Section: User Login UI */}
          <div className="flex flex-col items-center">
            {/* Avatar Placeholder */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="w-24 h-24 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center shadow-lg hover:border-white/40 transition-colors"
            >
              <DLogo size={45} className="text-white opacity-85" />
            </motion.div>

            <motion.h2
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="mt-4 text-xl font-semibold tracking-wide text-gray-100"
            >
              Shaurya Tiwari
            </motion.h2>
            
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="mt-1 text-sm text-gray-400"
            >
              Dr-D ID
            </motion.p>
          </div>

          {/* Bottom Section: Instruction Hint */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="flex flex-col items-center text-center gap-1"
          >
            <p className="text-sm text-neutral-400 animate-pulse">
              Click anywhere, or press Enter / Space to unlock
            </p>
            <p className="text-xs text-neutral-600 max-w-sm mt-4">
              Dr-D OS Workspace v1.2.0. Inspired by macOS.
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
