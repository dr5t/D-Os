"use client";

import React, { useEffect, useRef, useState } from "react";
import { useWorkspaceStore } from "@/stores/workspace-store";
import { BootScreen } from "@/components/boot/BootScreen";
import { LockScreen } from "@/components/lock/LockScreen";
import { Desktop } from "@/components/desktop/Desktop";
import { ShutdownScreen } from "@/components/boot/ShutdownScreen";

export const BootManager: React.FC = () => {
  const phase = useWorkspaceStore((state) => state.phase);
  const setPhase = useWorkspaceStore((state) => state.setPhase);
  const desktopBrightness = useWorkspaceStore((state) => state.desktopBrightness);

  const [audioUnlocked, setAudioUnlocked] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  
  // Track previous phase to know when we enter "boot" or "shutdown"
  const prevPhaseRef = useRef<string | null>(null);

  const createAudio = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current = null;
    }
    const audio = new Audio("/mac_startup.mp3");
    audio.currentTime = 0;
    audioRef.current = audio;
    return audio;
  };

  const playAudio = async (audio: HTMLAudioElement) => {
    try {
      console.log("[BOOT] Playing Startup Sound");
      await audio.play();
      console.log("[BOOT] Audio Success");
      setAudioUnlocked(true);
    } catch (err) {
      console.log("[BOOT] Audio Failed", err);
      // Wait for user interaction to unlock audio context later
    }
  };

  const startupSoundEnabled = useWorkspaceStore((state) => state.startupSoundEnabled);

  const boot = async () => {
    console.log("[BOOT] Starting Boot Sequence");
    if (startupSoundEnabled) {
      console.log("[BOOT] Creating Audio Instance");
      const audio = createAudio();
      await playAudio(audio);
    }
  };

  const restart = async () => {
    console.log("[BOOT] Restart Flow Triggered");
    // ShutdownScreen handles its own fade animation, wait for a fixed 1500ms
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setPhase("boot");
    await boot();
  };

  // Autoplay handling - unlock audio context on first user interaction if blocked
  useEffect(() => {
    if (audioUnlocked) return;
    const unlock = () => {
      setAudioUnlocked(true);
      console.log("[BOOT] Audio Context Unlocked");
    };
    window.addEventListener("mousedown", unlock, { once: true });
    window.addEventListener("keydown", unlock, { once: true });
    window.addEventListener("touchstart", unlock, { once: true, passive: true });
    return () => {
      window.removeEventListener("mousedown", unlock);
      window.removeEventListener("keydown", unlock);
      window.removeEventListener("touchstart", unlock);
    };
  }, [audioUnlocked]);

  // Phase transitions and initial boot
  useEffect(() => {
    if (prevPhaseRef.current !== "boot" && phase === "boot") {
      // Detach from synchronous effect cycle to satisfy linter
      setTimeout(() => {
        void boot();
      }, 0);
    }
    if (prevPhaseRef.current !== "shutdown" && phase === "shutdown") {
      setTimeout(() => {
        void restart();
      }, 0);
    }
    prevPhaseRef.current = phase;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  return (
    <>
      <div 
        className="pointer-events-none fixed inset-0 z-[99999] transition-all duration-300"
        style={{
          backdropFilter: desktopBrightness !== 100 ? `brightness(${desktopBrightness / 100})` : "none",
          backgroundColor: desktopBrightness < 100 ? `rgba(0, 0, 0, ${(100 - desktopBrightness) / 200})` : "transparent"
        }}
      />
      {phase === "boot" && <BootScreen />}
      {phase === "lock" && <LockScreen />}
      {phase === "desktop" && <Desktop />}
      {phase === "shutdown" && (
        <>
          <Desktop />
          <ShutdownScreen />
        </>
      )}
    </>
  );
};
