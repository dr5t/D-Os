"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useWorkspaceStore } from "@/stores/workspace-store";
import Image from "next/image";
import { Battery, Moon, Power, RotateCcw, Volume2, Wifi } from "lucide-react";

export const LockScreen: React.FC = () => {
  const setPhase = useWorkspaceStore((state) => state.setPhase);
  const restartWorkspace = useWorkspaceStore((state) => state.restartWorkspace);
  const batteryLevel = useWorkspaceStore((state) => state.batteryLevel);
  
  const [time, setTime] = useState("");
  const [date, setDate] = useState("");
  const [isMounted, setIsMounted] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  
  // macOS Login States
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  
  // Power / Sleep States
  const [isSleeping, setIsSleeping] = useState(false);
  const [isShutDown, setIsShutDown] = useState(false);
  const [powerMenuOpen, setPowerMenuOpen] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsMounted(true);
    
    const updateTimeAndDate = () => {
      const now = new Date();
      
      const formattedTime = now.toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      }).replace(" AM", "").replace(" PM", ""); // macOS styled lockscreen shows time without AM/PM suffix
      
      setTime(formattedTime);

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
    const img = new window.Image();
    img.src = "/joker.jpeg";
    img.onerror = () => console.error("Failed to load login wallpaper image: /joker.jpeg");
  }, []);

  const handleLoginAction = () => {
    if (isLoggingIn || unlocked) return;

    setIsLoggingIn(true);
    // Smooth authentication delay matching macOS user validation animation
    setTimeout(() => {
      setUnlocked(true);
      setTimeout(() => {
        setPhase("desktop");
      }, 550); // wait for fade out
    }, 1200);
  };

  const playOptionalSound = (src: string) => {
    const audio = new Audio(src);
    audio.volume = 0.45;
    audio.play().catch(() => {
      console.info(`Optional system sound unavailable or blocked: ${src}`);
    });
  };

  const handleSleep = () => {
    setPowerMenuOpen(false);
    setIsSleeping(true);
  };

  const handleRestart = () => {
    setPowerMenuOpen(false);
    playOptionalSound("/restart.mp3");
    window.setTimeout(() => restartWorkspace(), 180);
  };

  const handleShutdown = () => {
    setPowerMenuOpen(false);
    playOptionalSound("/shutdown.mp3");
    setIsShutDown(true);
  };

  // Keyboard listener: unlock on Enter or Space
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isSleeping) {
        setIsSleeping(false);
        return;
      }
      if (isShutDown) return;

      if (!isLoggingIn && !unlocked) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleLoginAction();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isSleeping, isShutDown, isLoggingIn, unlocked]);

  if (!isMounted) return null;

  if (isShutDown) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="fixed inset-0 z-50 bg-black select-none"
      />
    );
  }

  // 2. Sleep Screen Simulation
  if (isSleeping) {
    return (
      <div 
        onClick={() => setIsSleeping(false)}
        className="fixed inset-0 z-50 bg-black cursor-pointer select-none"
      />
    );
  }

  return (
    <AnimatePresence>
      {!unlocked && (
        <motion.div
          initial={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, scale: 1.04, filter: "blur(18px)" }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-40 text-white select-none overflow-hidden"
        >
          <div className="fixed inset-0 -z-10 h-screen w-screen overflow-hidden">
            <motion.div
              className="absolute inset-0 h-screen w-screen scale-110"
              animate={{ scale: isLoggingIn ? 1.16 : 1.1 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              style={{
                backgroundImage: "url('/joker.jpeg')",
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat"
              }}
            />
            <div className="absolute inset-0 bg-black/32 pointer-events-none" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_22%,rgba(255,255,255,0.18),transparent_26%)] pointer-events-none" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_42%,rgba(0,0,0,0.58)_100%)] pointer-events-none" />
            <div className="absolute inset-x-0 bottom-0 h-[46vh] bg-gradient-to-t from-black/46 via-black/18 to-transparent pointer-events-none" />
          </div>

          <div className="fixed right-7 top-6 z-20 flex items-center gap-3 text-white/88">
            <div className="flex items-center gap-3 rounded-full border border-white/15 bg-white/[0.08] px-3 py-1.5 shadow-[0_12px_36px_rgba(0,0,0,0.24),inset_0_1px_0_rgba(255,255,255,0.18)] backdrop-blur-[30px]">
              <Wifi className="h-4 w-4" />
              <Volume2 className="h-4 w-4" />
              <div className="flex items-center gap-1">
                <Battery className="h-4 w-4" />
                <span className="text-[11px] font-semibold tabular-nums">{batteryLevel}%</span>
              </div>
            </div>

            <div className="relative">
              <button
                onClick={() => setPowerMenuOpen((open) => !open)}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.08] text-white shadow-[0_12px_36px_rgba(0,0,0,0.24),inset_0_1px_0_rgba(255,255,255,0.18)] backdrop-blur-[30px] transition duration-200 hover:bg-white/18 hover:brightness-110 active:scale-95"
                aria-label="Power options"
              >
                <span className="text-[18px] leading-none text-white/95">⏻</span>
              </button>

              <AnimatePresence>
                {powerMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.98 }}
                    transition={{ duration: 0.18, ease: "easeOut" }}
                    className="absolute right-0 top-12 w-44 overflow-hidden rounded-[22px] border border-white/15 bg-white/[0.08] p-1.5 text-sm font-semibold text-white shadow-[0_20px_60px_rgba(0,0,0,0.38),inset_0_1px_0_rgba(255,255,255,0.18)] backdrop-blur-[30px]"
                  >
                    <button
                      onClick={handleSleep}
                      className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left transition hover:bg-white/16"
                    >
                      <Moon className="h-4 w-4" />
                      Sleep
                    </button>
                    <button
                      onClick={handleRestart}
                      className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left transition hover:bg-white/16"
                    >
                      <RotateCcw className="h-4 w-4" />
                      Restart
                    </button>
                    <button
                      onClick={handleShutdown}
                      className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left transition hover:bg-white/16"
                    >
                      <Power className="h-4 w-4" />
                      Shut Down
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          <div className="absolute left-1/2 top-[10vh] flex -translate-x-1/2 flex-col items-center">
            <div className="absolute top-8 h-36 w-[360px] rounded-full bg-white/12 blur-3xl" />
            <motion.p
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 0.9 }}
              transition={{ duration: 0.8 }}
              className="relative text-[17px] font-medium leading-none tracking-normal text-white/85 md:text-[19px]"
            >
              {date}
            </motion.p>
            <motion.h1
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1, duration: 0.8 }}
              className="relative mt-2 text-[96px] font-extralight leading-none text-white tabular-nums tracking-[-3px] drop-shadow-[0_10px_30px_rgba(0,0,0,0.24)] md:text-[112px]"
            >
              {time}
            </motion.h1>
          </div>

          <motion.div
            initial={{ y: 18, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.16, duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
            className="absolute bottom-[54px] left-1/2 flex -translate-x-1/2 flex-col items-center rounded-[28px] border border-white/15 bg-white/[0.08] px-6 pb-5 pt-6 shadow-[0_24px_80px_rgba(0,0,0,0.38),inset_0_1px_0_rgba(255,255,255,0.18)] backdrop-blur-[30px] md:bottom-[72px]"
          >
            <motion.button
              whileHover={{
                scale: 1.04,
                boxShadow: "0 0 28px rgba(255, 255, 255, 0.28), 0 12px 32px rgba(0,0,0,0.28)",
                borderColor: "rgba(255, 255, 255, 0.5)"
              }}
              whileTap={{ scale: 0.96 }}
              onClick={handleLoginAction}
              disabled={isLoggingIn}
              className="relative flex h-[84px] w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-full border border-white/45 bg-white/10 shadow-[0_10px_28px_rgba(0,0,0,0.28)] outline-none transition-all duration-200"
            >
              <Image
                src="/login-icon.jpeg"
                alt="Shaurya Tiwari"
                fill
                sizes="84px"
                className="object-cover"
                priority
                unoptimized
              />
            </motion.button>

            <h2 className="mt-4 text-[20px] font-semibold tracking-normal text-white drop-shadow">
              Shaurya Tiwari
            </h2>
            
            <p className="mt-1 text-[14px] font-normal tracking-normal text-white/80">
              Developer • Technical Lead
            </p>
            
            <div className="mt-4 flex h-8 items-center justify-center">
              {isLoggingIn ? (
                <div className="flex flex-col items-center gap-2">
                  <svg className="animate-spin h-5 w-5 text-white/80" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                </div>
              ) : (
                <button
                  onClick={handleLoginAction}
                  className="cursor-pointer rounded-full px-4 py-1.5 text-center text-[12px] font-medium text-white/72 transition duration-200 hover:bg-white/10 hover:text-white"
                >
                  Click to Unlock
                </button>
              )}
            </div>
          </motion.div>

        </motion.div>
      )}
    </AnimatePresence>
  );
};
