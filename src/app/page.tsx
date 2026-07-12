"use client";

import React, { useEffect, useState } from "react";
import { useWorkspaceStore } from "@/stores/workspace-store";
import { BootScreen } from "@/components/boot/BootScreen";
import { LockScreen } from "@/components/lock/LockScreen";
import { Desktop } from "@/components/desktop/Desktop";
import { ShutdownScreen } from "@/components/boot/ShutdownScreen";

export default function Home() {
  const phase = useWorkspaceStore((state) => state.phase);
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
      {phase === "boot" && <BootScreen />}
      {phase === "lock" && <LockScreen />}
      {phase === "desktop" && <Desktop />}
      {phase === "shutdown" && (
        <>
          <Desktop />
          <ShutdownScreen />
        </>
      )}
    </main>
  );
}
