"use client";

import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { useWorkspaceStore } from "@/stores/workspace-store";

export const ShutdownScreen: React.FC = () => {
  const setPhase = useWorkspaceStore((state) => state.setPhase);



  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed inset-0 z-50 bg-black pointer-events-none"
    />
  );
};
