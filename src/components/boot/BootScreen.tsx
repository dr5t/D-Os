"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useWorkspaceStore } from "@/stores/workspace-store";
import Image from "next/image";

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

    const duration = 4500; // 4.5 seconds to ensure startup sound fully plays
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
      // Removed audio.pause() to let sound echo naturally over Lock Screen
    };
  }, [setPhase]);

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="fixed inset-0 z-50 flex flex-col items-center pt-[38vh] bg-black select-none"
        >
          {/* Centered Sourced MacBook Apple Logo */}
          <div className="flex flex-col items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 0.95, scale: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative w-20 h-20"
            >
              <Image 
                src="/apple.png" 
                alt="Apple Logo" 
                fill 
                className="object-contain filter brightness-0 invert"
                priority
                unoptimized
              />
            </motion.div>

            {/* Sleek, Thin Modern macOS Progress Bar */}
            <div className="mt-[70px] w-52 h-[3px] bg-neutral-800 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-white rounded-full"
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
