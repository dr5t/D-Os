"use client";

import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { useWorkspaceStore } from "@/stores/workspace-store";

export const ShutdownScreen: React.FC = () => {
  const setPhase = useWorkspaceStore((state) => state.setPhase);

  useEffect(() => {
    // 1. Play shutdown sound if we had one, but standard macOS just fades out.
    // For now we'll do a quick fade to black then switch to boot screen
    const timer = setTimeout(() => {
      setPhase("boot");
    }, 1500);

    return () => clearTimeout(timer);
  }, [setPhase]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed inset-0 z-50 bg-black pointer-events-none"
    />
  );
};
