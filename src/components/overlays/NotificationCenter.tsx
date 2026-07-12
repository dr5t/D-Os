"use client";

import React, { useRef, useEffect } from "react";
import { useWorkspaceStore } from "@/stores/workspace-store";
import { motion, AnimatePresence } from "framer-motion";
import { Bell, X } from "lucide-react";

export const NotificationCenter: React.FC = () => {
  const { 
    notificationCenterOpen, setNotificationCenterOpen, 
    notifications, clearNotifications 
  } = useWorkspaceStore();

  const centerRef = useRef<HTMLDivElement>(null);

  // Close when clicking outside of the side drawer
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        notificationCenterOpen &&
        centerRef.current &&
        !centerRef.current.contains(e.target as Node)
      ) {
        // Only close if we didn't click the menu bar bell icon
        const clickedBell = (e.target as HTMLElement).closest("button");
        if (!clickedBell || !clickedBell.innerHTML.includes("Bell")) {
          setNotificationCenterOpen(false);
        }
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [notificationCenterOpen, setNotificationCenterOpen]);

  return (
    <AnimatePresence>
      {notificationCenterOpen && (
        <motion.div
          ref={centerRef}
          initial={{ x: "100%", opacity: 0.9 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: "100%", opacity: 0.9 }}
          transition={{ type: "spring", damping: 25, stiffness: 220 }}
          className="fixed right-4 top-10 z-40 w-80 rounded-[22px] border border-white/18 bg-white/14 p-3 text-white shadow-[0_24px_70px_rgba(0,0,0,0.38)] backdrop-blur-2xl select-none pointer-events-auto"
        >
          <div className="flex flex-col gap-3">
            <div className="flex justify-between items-center px-1">
              <div className="flex items-center gap-2">
                <Bell className="w-4 h-4" />
                <span className="text-sm font-semibold">Notifications</span>
              </div>
              <button onClick={() => setNotificationCenterOpen(false)} className="p-1 rounded-full hover:bg-white/12">
                <X className="w-4 h-4" />
              </button>
            </div>

            {notifications.length > 0 ? notifications.map((notif) => (
              <div key={notif.id} className="rounded-2xl border border-white/12 bg-black/22 p-3 shadow-sm">
                <div className="flex justify-between gap-3 text-[11px] text-white/55">
                  <span>Portfolio OS</span>
                  <span>{notif.timestamp}</span>
                </div>
                <div className="mt-1 text-[13px] font-semibold">{notif.title}</div>
                <p className="mt-1 text-[12px] leading-relaxed text-white/72">{notif.message}</p>
              </div>
            )) : (
              <div className="py-8 text-center text-sm font-medium text-white/55">No notifications</div>
            )}
          </div>
          {notifications.length > 0 && <button onClick={clearNotifications} className="mt-3 w-full rounded-xl py-2 text-xs font-semibold text-white/70 hover:bg-white/10">Clear</button>}
        </motion.div>
      )}
    </AnimatePresence>
  );
};
export default NotificationCenter;
