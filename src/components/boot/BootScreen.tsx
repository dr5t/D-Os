"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useWorkspaceStore } from "@/stores/workspace-store";
import Image from "next/image";

let lastBootAudioAt = 0;

export const BootScreen: React.FC = () => {
  const setPhase = useWorkspaceStore((state) => state.setPhase);
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    
    const initDelay = setTimeout(() => {
      if (Date.now() - lastBootAudioAt > 2500) {
        lastBootAudioAt = Date.now();
        const audio = new Audio("/mac_startup.mp3");
        audio.preload = "auto";
        audio.loop = false;
        audio.volume = 0.7;
        audio.addEventListener("canplaythrough", () => {
          console.log("Startup audio loaded");
        }, { once: true });
        audio.load();
        audio.play()
          .then(() => console.log("Startup audio playing"))
          .catch((err) => {
            console.warn("Autoplay blocked or audio failed:", err);
          });
      }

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
    }, 800);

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

            <div className="mt-[76px] w-[214px] h-[7px] bg-white/18 rounded-full overflow-hidden shadow-[0_0_24px_rgba(255,255,255,0.16)]">
              <motion.div
                className="h-full bg-white rounded-full shadow-[0_0_18px_rgba(255,255,255,0.72)]"
                style={{ width: `${progress}%` }}
                transition={{ ease: [0.22, 1, 0.36, 1] }}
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
