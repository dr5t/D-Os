"use client";

import React, { useRef, useEffect } from "react";
import { useWorkspaceStore } from "@/stores/workspace-store";
import { motion, AnimatePresence } from "framer-motion";
import { Bell, X, Trash2, Award, Zap, Code } from "lucide-react";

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
          className="fixed right-0 top-7 bottom-0 w-80 bg-white/70 dark:bg-[#1a1a24]/80 backdrop-blur-2xl border-l border-neutral-200 dark:border-neutral-800/80 shadow-2xl z-30 p-5 text-neutral-800 dark:text-neutral-200 text-xs font-semibold flex flex-col justify-between select-none pointer-events-auto"
        >
          {/* Header */}
          <div className="flex flex-col gap-4">
            <div className="flex justify-between items-center select-none pb-3 border-b border-neutral-200 dark:border-neutral-800/40">
              <div className="flex items-center gap-2">
                <Bell className="w-4 h-4 text-indigo-500" />
                <span className="text-sm font-bold">Notification Center</span>
              </div>
              <button
                onClick={() => setNotificationCenterOpen(false)}
                className="p-1 hover:bg-neutral-200/50 dark:hover:bg-neutral-800/30 rounded cursor-pointer transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Status cards / summaries */}
            <div className="flex flex-col gap-2.5">
              {/* Learning goal */}
              <div className="p-3 bg-indigo-500/10 border border-indigo-500/15 rounded-xl">
                <div className="flex items-center gap-1.5 font-bold text-indigo-600 dark:text-indigo-400">
                  <Zap className="w-3.5 h-3.5" />
                  <span>Current Learning Goal</span>
                </div>
                <p className="text-[10px] opacity-75 mt-1 leading-relaxed">
                  Deepening skills in Next.js 15 App router structures and server-side operations.
                </p>
              </div>

              {/* Current project */}
              <div className="p-3 bg-amber-500/10 border border-amber-500/15 rounded-xl">
                <div className="flex items-center gap-1.5 font-bold text-amber-600 dark:text-amber-400">
                  <Code className="w-3.5 h-3.5" />
                  <span>Active Development</span>
                </div>
                <p className="text-[10px] opacity-75 mt-1 leading-relaxed">
                  Building responsive, premium macOS desktop interfaces for portfolio projects.
                </p>
              </div>
            </div>

            {/* Logs List */}
            <div className="flex flex-col gap-2.5 mt-4">
              <h4 className="text-[10px] uppercase font-bold text-neutral-400">Recent Alerts</h4>
              {notifications.length > 0 ? (
                <div className="flex flex-col gap-2 max-h-80 overflow-y-auto pr-1">
                  {notifications.map((notif) => (
                    <div
                      key={notif.id}
                      className="p-3 bg-neutral-200/40 dark:bg-neutral-800/25 border border-neutral-200/40 dark:border-neutral-800/30 rounded-xl flex flex-col gap-1"
                    >
                      <span className="font-bold">{notif.title}</span>
                      <span className="text-[10px] opacity-75 leading-relaxed">{notif.message}</span>
                      <span className="text-[9px] opacity-40 self-end mt-1">{notif.timestamp}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-6 text-neutral-400 font-bold">
                  No notifications
                </div>
              )}
            </div>
          </div>

          {/* Clear notifications footer */}
          {notifications.length > 0 && (
            <button
              onClick={clearNotifications}
              className="w-full py-2 bg-neutral-200 dark:bg-neutral-800 hover:bg-neutral-300 dark:hover:bg-neutral-700 rounded-lg flex items-center justify-center gap-1.5 transition-colors cursor-pointer select-none"
            >
              <Trash2 className="w-3.5 h-3.5 text-neutral-500" />
              <span>Clear Notification History</span>
            </button>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};
export default NotificationCenter;
