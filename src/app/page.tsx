"use client";

import React, { useEffect, useState } from "react";
import { BootManager } from "@/components/boot/BootManager";
import { MotionConfig } from "framer-motion";

export default function Home() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  if (!mounted) {
    // Blank screen during SSR to client transition
    return <div className="fixed inset-0 bg-black" />;
  }

  return (
    <main className="w-full h-screen overflow-hidden bg-black select-none">
      <MotionConfig reducedMotion="user">
        <BootManager />
      </MotionConfig>
    </main>
  );
}
