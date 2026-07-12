"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { DLogo } from "./DLogo";
import { useWorkspaceStore } from "@/stores/workspace-store";

export const BootScreen: React.FC = () => {
  const setPhase = useWorkspaceStore((state) => state.setPhase);
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    // Progress bar animation: complete in ~3 seconds
    const totalDuration = 3000;
    const intervalTime = 50;
    const steps = totalDuration / intervalTime;
    const increment = 100 / steps;

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + increment;
        if (next >= 100) {
          clearInterval(timer);
          setIsDone(true);
          // Wait 500ms after progress reaches 100% to transition
          setTimeout(() => {
            setPhase("lock");
          }, 600);
          return 100;
        }
        return next;
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, [setPhase]);

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-between bg-black text-white py-16 px-4 select-none"
        >
          {/* Top spacer */}
          <div />

          {/* Central Logo and Loading Bar */}
          <div className="flex flex-col items-center">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
            >
              <DLogo size={120} />
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="mt-6 text-2xl md:text-3xl font-light tracking-wide bg-gradient-to-r from-gray-100 to-gray-400 bg-clip-text text-transparent"
            >
              Dr-D Workspace
            </motion.h1>

            {/* Loading Bar */}
            <div className="mt-12 w-56 h-1 bg-neutral-800 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-white rounded-full"
                style={{ width: `${progress}%` }}
                transition={{ ease: "easeInOut" }}
              />
            </div>
          </div>

          {/* Footer Disclaimer */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            transition={{ delay: 1, duration: 1 }}
            className="text-xs text-neutral-500 text-center max-w-sm leading-relaxed"
          >
            Inspired by the macOS user experience. Not affiliated with Apple Inc.
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
