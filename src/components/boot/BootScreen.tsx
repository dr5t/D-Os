"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useWorkspaceStore } from "@/stores/workspace-store";

export const BootScreen: React.FC = () => {
  const setPhase = useWorkspaceStore((state) => state.setPhase);
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    // Play macOS startup sound immediately on boot
    const audio = new Audio("/mac_startup.mp3");
    audio.volume = 0.6;
    audio.play().catch((err) => {
      console.warn("Autoplay blocked or audio failed:", err);
    });

    const duration = 2800; // match the 2.77s estimated duration of mac_startup.mp3
    const startTime = Date.now();

    const timer = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const pct = Math.min((elapsed / duration) * 100, 100);
      setProgress(pct);

      if (elapsed >= duration) {
        clearInterval(timer);
        setIsDone(true);
        // Wait 500ms for exit animation, then go to lock screen
        setTimeout(() => {
          setPhase("lock");
        }, 550);
      }
    }, 25);

    return () => {
      clearInterval(timer);
      audio.pause();
    };
  }, [setPhase]);

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#ececec] select-none"
        >
          {/* Proportional Official Apple Logo SVG (Centered) */}
          <div className="flex flex-col items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 0.85, scale: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <svg viewBox="0 0 512 512" className="w-[84px] h-[84px] fill-[#333333]">
                <path d="M310.8 108c.5-27.1 23-49.3 49.3-49.3.4 0 .8 0 1.2.1-1.3 27.6-23.7 49.6-49.6 49.6-.4 0-.7 0-1-.1-1.1.1-2.2.1-3.3.1zm115.9 261.3c-1.3 2.9-2.7 5.9-4.3 8.8-19.7 34.3-37.4 67.2-64.8 67.2-26.6 0-32-16.7-62.5-16.7-30.8 0-37.1 16.5-62.6 16.7-26.6.2-46.7-35.3-66.6-69.6-40.9-70.1-51.5-144.1-12.7-210.5 19.3-33 53.7-53.7 90-54.1 27.2-.3 49 16.5 63.8 16.5 14.6 0 40.5-20.1 73.1-16.8 13.6.6 52 5.5 76.5 41.5-2 1.2-45.7 26.6-45.2 78.4.5 62 53.7 81.3 54.3 81.5-1.2 3.2-16.5 44-46.1 84.1v.1z" />
              </svg>
            </motion.div>

            {/* Sleek, Thin Classic macOS Progress Bar */}
            <div className="mt-20 w-52 h-[3.5px] bg-[#d2d2d2] rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-[#4a4a4a] rounded-full"
                style={{ width: `${progress}%` }}
                transition={{ ease: "linear" }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
