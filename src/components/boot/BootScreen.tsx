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
    let timer: NodeJS.Timeout;
    
    // 1. Initial delay for logo fade-in
    const initDelay = setTimeout(() => {
      // 2. Play startup sound
      const audio = new Audio("/mac_startup.mp3");
      audio.volume = 0.6;
      audio.play().catch((err) => {
        console.warn("Autoplay blocked or audio failed:", err);
      });

      // 3. Start progress bar
      const duration = 4000;
      const startTime = Date.now();

      timer = setInterval(() => {
        const elapsed = Date.now() - startTime;
        const pct = Math.min((elapsed / duration) * 100, 100);
        setProgress(pct);

        if (elapsed >= duration) {
          clearInterval(timer);
          setIsDone(true);
          setTimeout(() => {
            setPhase("lock");
          }, 550);
        }
      }, 25);
    }, 800); // 800ms delay matches logo fade in

    return () => {
      clearTimeout(initDelay);
      if (timer) clearInterval(timer);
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
          {/* Centered sourced MacBook Apple logo */}
          <div className="flex flex-col items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 0.95, scale: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative w-20 h-20"
            >
              <Image 
                src="/apple-removebg-preview.png"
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
