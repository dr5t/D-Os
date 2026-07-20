"use client";

import React from "react";
import { motion } from "framer-motion";

export const ShutdownScreen: React.FC = () => {



  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed inset-0 z-50 bg-black pointer-events-none"
    />
  );
};
