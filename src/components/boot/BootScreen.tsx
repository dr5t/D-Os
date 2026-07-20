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
    const initDelay = setTimeout(() => {
      // Just tell Framer motion to animate to 100% over 4s
      setProgress(100);
      
      setTimeout(() => {
        setIsDone(true);
        setTimeout(() => {
          setPhase("lock");
        }, 550);
      }, 4000);
    }, 800);

    return () => clearTimeout(initDelay);
  }, [setPhase]);

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="fixed inset-0 z-50 flex flex-col items-center bg-black select-none"
        >
          <div className="mt-[34vh] flex flex-col items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-[82px] h-[82px]"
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

            <div className="mt-[76px] w-[214px] h-[7px] bg-white/20 rounded-full overflow-hidden border border-white/10">
              <motion.div
                className="h-full bg-white rounded-full shadow-[0_0_10px_rgba(255,255,255,0.5)]"
                initial={{ width: "0%" }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 4, ease: [0.33, 1, 0.68, 1] }}
              />
            </div>
          </div>

          <div className="fixed bottom-8 left-8 text-[11px] font-semibold tracking-[0.22em] text-white/72">
            PORTFOLIO®
          </div>
          <div className="fixed bottom-8 right-8 max-w-[min(420px,calc(100vw-64px))] text-right text-[11px] font-medium tracking-wide text-white/70">
            For the best experience, press ⌘ + F to enter Full Screen
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
