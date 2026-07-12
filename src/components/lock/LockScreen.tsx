"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useWorkspaceStore } from "@/stores/workspace-store";
import { DLogo } from "../boot/DLogo";
import Image from "next/image";

export const LockScreen: React.FC = () => {
  const setPhase = useWorkspaceStore((state) => state.setPhase);
  const restartWorkspace = useWorkspaceStore((state) => state.restartWorkspace);
  
  const [time, setTime] = useState("");
  const [date, setDate] = useState("");
  const [isMounted, setIsMounted] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  
  // macOS Login States
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  
  // Power / Sleep States
  const [isSleeping, setIsSleeping] = useState(false);
  const [isShutDown, setIsShutDown] = useState(false);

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

  // 1. Shut Down Screen Simulation
  if (isShutDown) {
    return (
      <div className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-center select-none font-sans text-neutral-400">
        <motion.button
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          onClick={() => {
            setIsShutDown(false);
            restartWorkspace();
          }}
          className="flex flex-col items-center gap-3 group cursor-pointer"
        >
          <div className="w-16 h-16 rounded-full bg-neutral-900 border border-neutral-850 flex items-center justify-center text-white group-hover:bg-neutral-800 transition-all shadow-lg active:scale-95 duration-150">
            <svg className="w-6 h-6 fill-none stroke-current" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5.636 5.636a9 9 0 1012.728 0M12 3v9"/>
            </svg>
          </div>
          <span className="text-xs font-bold tracking-wide uppercase text-neutral-500 group-hover:text-neutral-300 transition-colors">
            Press to Power On MacBook
          </span>
        </motion.button>
      </div>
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
          exit={{ opacity: 0, y: "-100%" }}
          transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
          className="fixed inset-0 z-40 flex flex-col items-center justify-between py-16 px-4 text-white select-none relative overflow-hidden"
        >
          {/* Blurred Sonoma Wallpaper Background */}
          <div className="absolute inset-0 -z-10 w-full h-full">
            <Image
              src="/wallpapers/joker.png"
              alt="Lockscreen Wallpaper"
              fill
              className="object-cover w-full h-full select-none pointer-events-none -z-10"
              unoptimized
            />
            {/* Heavy Backdrop Blur and Dark Overlay */}
            <div className="absolute inset-0 backdrop-blur-[60px] bg-black/40 pointer-events-none" />
          </div>

          {/* Top Section: Date and Time */}
          <div className="flex flex-col items-center mt-6">
            <motion.p
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 0.9 }}
              transition={{ duration: 0.8 }}
              className="text-lg md:text-xl font-bold tracking-wide text-white/95"
            >
              {date}
            </motion.p>
            <motion.h1
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1, duration: 0.8 }}
              className="text-7xl md:text-8xl font-thin tracking-tighter mt-1 text-white tabular-nums drop-shadow-md"
            >
              {time}
            </motion.h1>
          </div>

          {/* Middle Section: User Selection UI */}
          <div className="flex flex-col items-center">
            {/* Centered Profile Avatar with hover glow and click scale */}
            <motion.button
              whileHover={{ 
                scale: 1.03,
                boxShadow: "0 0 25px rgba(255, 255, 255, 0.35)",
                borderColor: "rgba(255, 255, 255, 0.45)"
              }}
              whileTap={{ scale: 0.96 }}
              onClick={handleLoginAction}
              disabled={isLoggingIn}
              className="w-24 h-24 rounded-full bg-gradient-to-tr from-purple-600 to-indigo-650 border border-white/25 flex items-center justify-center shadow-2xl transition-all duration-200 cursor-pointer overflow-hidden outline-none"
            >
              <DLogo size={42} className="text-white opacity-95" />
            </motion.button>

            {/* Name */}
            <h2 className="mt-4 text-xl font-bold tracking-wide text-white drop-shadow">
              Shaurya Tiwari
            </h2>
            
            {/* Subtitle */}
            <p className="mt-1 text-xs font-semibold tracking-wide text-white/60">
              Developer • Technical Lead
            </p>
            
            {/* Login / Auth Interaction Action Area */}
            <div className="h-16 mt-6 flex items-center justify-center">
              {isLoggingIn ? (
                <div className="flex flex-col items-center gap-2">
                  <svg className="animate-spin h-5 w-5 text-white/80" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  <span className="text-[10px] text-white/40 tracking-wider font-semibold uppercase animate-pulse">
                    Authenticating...
                  </span>
                </div>
              ) : (
                <button
                  onClick={handleLoginAction}
                  className="text-xs font-bold text-white/80 hover:text-white transition duration-200 cursor-pointer text-center bg-white/10 hover:bg-white/15 px-4 py-1.5 rounded-full border border-white/10 shadow-sm"
                >
                  Click Shaurya Tiwari to enter Workspace
                </button>
              )}
            </div>
          </div>

          {/* Bottom Section: Sleep, Restart, Shut Down buttons */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 1.5, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="flex flex-col items-center gap-8 w-full z-10"
          >
            {/* Action buttons styled exactly like MacBook lock screen */}
            <div className="flex gap-12 text-[10px] text-white/75 font-bold tracking-wide select-none">
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  setIsSleeping(true);
                }}
                className="flex flex-col items-center gap-2 hover:text-white transition duration-200 cursor-pointer group"
              >
                <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center border border-white/10 group-hover:bg-white/20 transition-all shadow-md active:scale-95 duration-100">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M12 3a9 9 0 0 0 9 9 9.75 9.75 0 0 1-9-9Z"/>
                  </svg>
                </div>
                <span>Sleep</span>
              </button>
              
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  restartWorkspace();
                }}
                className="flex flex-col items-center gap-2 hover:text-white transition duration-200 cursor-pointer group"
              >
                <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center border border-white/10 group-hover:bg-white/20 transition-all shadow-md active:scale-95 duration-100">
                  <svg className="w-4 h-4 fill-none stroke-current" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99"/>
                  </svg>
                </div>
                <span>Restart</span>
              </button>
              
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  setIsShutDown(true);
                }}
                className="flex flex-col items-center gap-2 hover:text-white transition duration-200 cursor-pointer group"
              >
                <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center border border-white/10 group-hover:bg-white/20 transition-all shadow-md active:scale-95 duration-100">
                  <svg className="w-4 h-4 fill-none stroke-current" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5.636 5.636a9 9 0 1012.728 0M12 3v9"/>
                  </svg>
                </div>
                <span>Shut Down</span>
              </button>
            </div>
            
            {/* OS details */}
            <p className="text-[10px] text-white/30 font-medium tracking-wide">
              Dr-D OS Workspace v1.2.0. Inspired by macOS.
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
