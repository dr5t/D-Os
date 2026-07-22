"use client";

import React, { useState, useEffect, useRef } from "react";
import { useWorkspaceStore } from "@/stores/workspace-store";
import { useFinderStore } from "@/stores/finder-store";
import Image from "next/image";
import { 
  Wifi, WifiOff, Volume2, VolumeX, Battery, BatteryCharging, 
  Search, Sun, Moon, Bell, Settings as SettingsIcon,
  Unlock, RotateCcw, SlidersHorizontal, PowerOff, MoonStar,
} from "lucide-react";
import { FinderSection } from "@/types";

interface MenuBarProps {
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
}

export const MenuBar: React.FC<MenuBarProps> = ({ isFullscreen, onToggleFullscreen }) => {
  const {
    theme, setTheme, wifiOn, setWifiOn, soundVolume, setSoundVolume,
    batteryLevel, batteryCharging, setPhase, restartWorkspace, openApp, closeApp,
    setSpotlightOpen, setNotificationCenterOpen, notificationCenterOpen,
    notifications, focusedWindowId, minimizeApp, maximizeApp,
    controlCenterOpen, setControlCenterOpen
  } = useWorkspaceStore();

  const setActiveSection = useFinderStore((state) => state.setActiveSection);

  const [timeStr, setTimeStr] = useState("");
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [activeRightMenu, setActiveRightMenu] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
      const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
      
      const dayName = days[now.getDay()];
      const dateVal = now.getDate();
      const monthName = months[now.getMonth()];
      const timeVal = now.toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      });

      setTimeStr(`${dayName} ${dateVal} ${monthName} ${timeVal}`);
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setActiveDropdown(null);
        setActiveRightMenu(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleDropdown = (menuName: string) => {
    setActiveDropdown(activeDropdown === menuName ? null : menuName);
  };

  const handleMenuClick = (action: () => void) => {
    action();
    setActiveDropdown(null);
        setActiveRightMenu(null);
  };

  const handleOpenFinderSection = (section: FinderSection) => {
    setActiveSection(section);
    openApp("finder");
  };

  // Dynamic App Menu Generation
  const activeAppId = focusedWindowId || "finder";
  const activeAppName = activeAppId === "finder" ? "Finder" : activeAppId.charAt(0).toUpperCase() + activeAppId.slice(1);

  const getDynamicMenus = () => {
    // 1. Apple Menu (Always the same)
    const appleMenu = {
      name: "Apple",
      isLogo: true,
      items: [
        { label: "About This Mac", action: () => openApp("about") },
        { type: "separator" },
        { label: "System Settings...", icon: SettingsIcon, action: () => openApp("settings") },
        { label: "App Store...", action: () => {} },
        { type: "separator" },
        { label: "Recent Items", action: () => handleOpenFinderSection("recents") },
        { type: "separator" },
        { label: "Force Quit...", action: () => focusedWindowId && closeApp(focusedWindowId) },
        { type: "separator" },
        { label: "Sleep", icon: MoonStar, action: () => setPhase("lock") },
        { label: "Restart...", icon: RotateCcw, action: () => restartWorkspace() },
        { label: "Shut Down...", icon: PowerOff, action: () => setPhase("shutdown") },
        { type: "separator" },
        { label: "Lock Screen", icon: Unlock, action: () => setPhase("lock") },
      ],
    };

    // 2. App Name Menu (Bold)
    const appMenu = {
      name: activeAppName,
      isBold: true,
      items: [
        { label: `About ${activeAppName}`, action: () => {} },
        { type: "separator" },
        { label: "Preferences...", action: () => openApp("settings") },
        { type: "separator" },
        { label: `Quit ${activeAppName}`, action: () => focusedWindowId && closeApp(focusedWindowId) },
      ],
    };

    // 3. File Menu
    const fileMenu = {
      name: activeAppId === "terminal" ? "Shell" : "File",
      items: [
        { label: activeAppId === "terminal" ? "New Window" : "New File", action: () => {} },
        { label: "Open...", action: () => openApp("finder") },
        { type: "separator" },
        { label: "Close Window", action: () => focusedWindowId && closeApp(focusedWindowId) },
      ],
    };

    // 4. Edit Menu
    const editMenu = {
      name: "Edit",
      items: [
        { label: "Undo", action: () => {} },
        { label: "Redo", action: () => {} },
        { type: "separator" },
        { label: "Cut", action: () => {} },
        { label: "Copy", action: () => {} },
        { label: "Paste", action: () => {} },
        { label: "Select All", action: () => {} },
      ],
    };

    // 5. View Menu
    const viewMenu = {
      name: "View",
      items: [
        { label: "Show Toolbar", action: () => {} },
        { label: "Customize Toolbar...", action: () => {} },
        { type: "separator" },
        { label: isFullscreen ? "Exit Full Screen" : "Enter Full Screen", action: onToggleFullscreen },
      ],
    };

    // 6. Go Menu (Only Finder)
    const goMenu = {
      name: "Go",
      items: [
        { label: "Back", action: () => {} },
        { label: "Forward", action: () => {} },
        { type: "separator" },
        { label: "Recents", action: () => handleOpenFinderSection("recents") },
        { label: "Applications", action: () => handleOpenFinderSection("apps") },
        { label: "Projects", action: () => handleOpenFinderSection("projects") },
      ],
    };

    // 7. Window Menu
    const windowMenu = {
      name: "Window",
      items: [
        { label: "Minimize", action: () => focusedWindowId && minimizeApp(focusedWindowId) },
        { label: "Zoom", action: () => focusedWindowId && maximizeApp(focusedWindowId) },
        { type: "separator" },
        { label: "Bring All to Front", action: () => {} },
      ],
    };

    // 8. Help Menu
    const helpMenu = {
      name: "Help",
      items: [
        { label: `${activeAppName} Help`, action: () => handleOpenFinderSection("contact") },
      ],
    };

    const menus = [appleMenu, appMenu, fileMenu, editMenu, viewMenu];
    
    if (activeAppId === "finder") {
      menus.push(goMenu);
    }
    
    menus.push(windowMenu, helpMenu);

    return menus;
  };

  const leftMenus = getDynamicMenus();

  return (
    <div
      ref={dropdownRef}
      className="fixed top-0 left-0 right-0 h-7 bg-white/14 dark:bg-black/18 backdrop-blur-2xl backdrop-saturate-200 border-b border-white/18 z-30 flex items-center justify-between px-4 text-xs font-semibold text-white select-none shadow-[0_1px_18px_rgba(0,0,0,0.16)]"
    >
      <div className="flex items-center gap-4">
        {leftMenus.map((menu) => {
          const isBold = (menu as Record<string, unknown>).isBold;
          return (
            <div key={menu.name} className="relative h-full">
              <button
                onMouseDown={() => toggleDropdown(menu.name)}
                onMouseEnter={() => activeDropdown && setActiveDropdown(menu.name)}
                className={`h-full px-3 flex items-center transition-colors
                  ${activeDropdown === menu.name ? "bg-white/20 text-white" : "hover:bg-white/10"}
                  ${isBold ? "font-bold text-[13px]" : ""}
                `}
              >
              { (menu as Record<string, unknown>).isLogo ? (
                <Image
                  src="/apple-removebg-preview.png"
                  alt="Apple menu"
                  width={15}
                  height={15}
                  className="brightness-0 invert"
                  unoptimized
                />
              ) : (
                menu.name
              )}
            </button>

            {activeDropdown === menu.name && (
              <div className="absolute left-0 mt-1 w-52 bg-white/78 dark:bg-neutral-950/72 backdrop-blur-2xl border border-white/20 rounded-xl shadow-2xl py-1 z-40 text-neutral-900 dark:text-neutral-100 animate-in fade-in slide-in-from-top-1 duration-150">
                {menu.items.map((item, idx) => {
                  if ("type" in item && item.type === "separator") {
                    return (
                      <div
                        key={`sep-${idx}`}
                        className="my-1 border-t border-black/10 dark:border-white/10"
                      />
                    );
                  }

                  const activeItem = item as { label: string; action: () => void; icon?: React.ComponentType<{className?: string}> };
                  return (
                    <button
                      key={activeItem.label}
                      onClick={() => handleMenuClick(activeItem.action)}
                      className="w-full text-left px-3 py-1.5 hover:bg-indigo-600 hover:text-white transition-colors duration-100 flex items-center justify-between cursor-pointer rounded-sm"
                    >
                      <span>{activeItem.label}</span>
                      {activeItem.icon && <activeItem.icon className="w-3.5 h-3.5 opacity-60" />}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
          );
        })}
        <button
          onClick={onToggleFullscreen}
          className="px-2 py-0.5 rounded cursor-pointer transition-colors duration-150 hover:bg-white/12"
        >
          {isFullscreen ? "Exit Full Screen" : "Full Screen"}
        </button>
      </div>

      <div className="flex items-center gap-3.5 text-[11px] font-medium tracking-tight">
        <button
          onClick={() => { setSpotlightOpen(true); setActiveRightMenu(null); }}
          className="hover:bg-white/12 p-1 rounded cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
          title="Spotlight Search (Cmd + Space)"
        >
          <Search className="w-3.5 h-3.5" />
        </button>

        <div className="relative">
          <button
            onClick={() => { setControlCenterOpen(!controlCenterOpen); setActiveRightMenu(null); }}
            className={`hover:bg-white/12 p-1 rounded cursor-pointer transition-colors ${
              controlCenterOpen ? "bg-white/18" : ""
            }`}
            title="Control Center"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Wi-Fi Menu */}
        <div className="relative">
          <button
            onClick={() => setActiveRightMenu(activeRightMenu === 'wifi' ? null : 'wifi')}
            className={`hover:bg-white/12 p-1 rounded cursor-pointer transition-colors ${activeRightMenu === 'wifi' ? "bg-white/18" : ""}`}
            title={wifiOn ? "Wi-Fi Connected" : "Wi-Fi Off"}
          >
            {wifiOn ? <Wifi className="w-3.5 h-3.5" /> : <WifiOff className="w-3.5 h-3.5 opacity-55" />}
          </button>
          
          {activeRightMenu === 'wifi' && (
            <div className="absolute right-0 top-7 w-64 bg-white/78 dark:bg-neutral-950/72 backdrop-blur-2xl border border-white/20 rounded-xl shadow-2xl p-2 z-40 text-neutral-900 dark:text-neutral-100 animate-in fade-in slide-in-from-top-1 duration-150">
              <div className="flex justify-between items-center px-2 py-1 mb-1">
                <span className="font-semibold text-[13px]">Wi-Fi</span>
                <button 
                  onClick={() => setWifiOn(!wifiOn)}
                  className={`w-9 h-5 rounded-full relative transition-colors ${wifiOn ? 'bg-indigo-500' : 'bg-neutral-300 dark:bg-neutral-700'}`}
                >
                  <div className={`absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full shadow-sm transition-transform ${wifiOn ? 'translate-x-4' : 'translate-x-0'}`} />
                </button>
              </div>
              {wifiOn && (
                <>
                  <div className="my-1 border-t border-black/10 dark:border-white/10" />
                  <div className="px-2 py-1 text-xs text-neutral-500 font-medium">Preferred Networks</div>
                  <button className="w-full text-left px-2 py-1.5 hover:bg-indigo-600 hover:text-white transition-colors duration-100 rounded-md flex items-center justify-between group">
                    <span className="font-semibold">Shaurya&apos;s Network</span>
                    <Wifi className="w-4 h-4" />
                  </button>
                  <button className="w-full text-left px-2 py-1.5 hover:bg-indigo-600 hover:text-white transition-colors duration-100 rounded-md flex items-center justify-between group">
                    <span>Guest Network</span>
                    <Wifi className="w-4 h-4 opacity-50" />
                  </button>
                </>
              )}
            </div>
          )}
        </div>

        {/* Volume (Keep Hover) */}
        <div className="relative group flex items-center">
          <button
            onClick={() => setSoundVolume(soundVolume > 0 ? 0 : 80)}
            className="hover:bg-white/12 p-1 rounded cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
          >
            {soundVolume > 0 ? (
              <Volume2 className="w-3.5 h-3.5" />
            ) : (
              <VolumeX className="w-3.5 h-3.5 opacity-55" />
            )}
          </button>
          <div className="absolute right-0 top-6 hidden group-hover:block bg-white/82 dark:bg-neutral-950/82 border border-white/20 backdrop-blur-xl p-2 rounded-lg shadow-lg z-50">
            <input
              type="range"
              min="0"
              max="100"
              value={soundVolume}
              onChange={(e) => setSoundVolume(Number(e.target.value))}
              className="w-20 h-1 accent-indigo-600 bg-neutral-200 dark:bg-neutral-800 rounded-lg cursor-pointer"
            />
          </div>
        </div>

        <button
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          className="hover:bg-white/12 p-1 rounded cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
          title="Toggle Light/Dark Theme"
        >
          {theme === "dark" ? (
            <Sun className="w-3.5 h-3.5 text-yellow-400" />
          ) : (
            <Moon className="w-3.5 h-3.5" />
          )}
        </button>

        {/* Battery Menu */}
        <div className="relative">
          <button
            onClick={() => setActiveRightMenu(activeRightMenu === 'battery' ? null : 'battery')}
            className={`hover:bg-white/12 p-1 rounded cursor-pointer transition-colors flex items-center gap-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50 ${activeRightMenu === 'battery' ? "bg-white/18" : ""}`}
            title={batteryCharging ? "Charging" : `${batteryLevel}% Remaining`}
          >
            {batteryCharging ? (
              <BatteryCharging className="w-4 h-4 text-emerald-400 animate-pulse" />
            ) : (
              <Battery className="w-4 h-4 rotate-90 scale-85 origin-center" />
            )}
            <span className="tabular-nums pr-0.5">{batteryLevel}%</span>
          </button>
          
          {activeRightMenu === 'battery' && (
            <div className="absolute right-0 top-7 w-60 bg-white/78 dark:bg-neutral-950/72 backdrop-blur-2xl border border-white/20 rounded-xl shadow-2xl py-2 z-40 text-neutral-900 dark:text-neutral-100 animate-in fade-in slide-in-from-top-1 duration-150 text-[13px]">
              <div className="px-3 py-1 flex justify-between font-semibold">
                <span>Battery</span>
                <span>{batteryLevel}%</span>
              </div>
              <div className="px-3 py-1 text-xs text-neutral-500">
                Power Source: {batteryCharging ? 'Power Adapter' : 'Battery'}
              </div>
              <div className="my-1 border-t border-black/10 dark:border-white/10" />
              <div className="px-3 py-1 text-xs text-neutral-500 mb-1">Significant Energy</div>
              <div className="px-3 py-1 flex justify-between items-center opacity-90 cursor-default hover:bg-white/5 rounded-md mx-1">
                <span className="flex items-center gap-2"><Image src="/icons/safari.png" alt="Safari" width={16} height={16} /> Safari</span>
              </div>
              <div className="px-3 py-1 flex justify-between items-center opacity-90 cursor-default hover:bg-white/5 rounded-md mx-1 mt-0.5">
                <span className="flex items-center gap-2"><Image src="/vscode.png" alt="Code" width={16} height={16} className="rounded-sm" /> VS Code</span>
              </div>
            </div>
          )}
        </div>

        {/* Notification Center */}
        <button
          onClick={() => { setNotificationCenterOpen(!notificationCenterOpen); setActiveRightMenu(null); }}
          className={`hover:bg-white/12 p-1 rounded cursor-pointer transition-colors relative focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50 ${
            notificationCenterOpen ? "bg-white/18" : ""
          }`}
        >
          <Bell className="w-3.5 h-3.5" />
          {notifications.length > 0 && (
            <span className="absolute top-0.5 right-0.5 w-1.5 h-1.5 bg-rose-500 rounded-full" />
          )}
        </button>

        {/* Clock/Calendar Menu */}
        <div className="relative">
          <button
            onClick={() => setActiveRightMenu(activeRightMenu === 'clock' ? null : 'clock')}
            className={`text-[11px] font-medium tracking-tight px-1.5 py-1 rounded select-none cursor-pointer text-white tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50 ${activeRightMenu === 'clock' ? "bg-white/18" : "hover:bg-white/12"}`}
          >
            {timeStr}
          </button>
          
          {activeRightMenu === 'clock' && (
            <div className="absolute right-0 top-7 w-64 bg-white/78 dark:bg-neutral-950/72 backdrop-blur-2xl border border-white/20 rounded-xl shadow-2xl p-4 z-40 text-neutral-900 dark:text-neutral-100 animate-in fade-in slide-in-from-top-1 duration-150">
              <div className="text-sm font-bold text-red-500 dark:text-red-400 mb-2 uppercase tracking-wide">
                {timeStr.split(" ")[1]} {timeStr.split(" ")[2]}
              </div>
              <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-medium mb-1">
                {['S','M','T','W','T','F','S'].map((d, i) => (
                  <div key={i} className="text-neutral-400 font-bold">{d}</div>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-1 text-center text-xs">
                {/* Pad empty days for visual */}
                {Array.from({length: new Date(new Date().getFullYear(), new Date().getMonth(), 1).getDay()}).map((_, i) => (
                  <div key={`empty-${i}`} className="w-7 h-7" />
                ))}
                {Array.from({length: new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0).getDate()}).map((_, i) => {
                  const today = new Date().getDate();
                  const isToday = i + 1 === today;
                  return (
                    <div 
                      key={i} 
                      className={`w-7 h-7 flex items-center justify-center rounded-full transition-colors ${isToday ? 'bg-red-500 text-white font-bold shadow-md' : 'hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer text-neutral-700 dark:text-neutral-200'}`}
                    >
                      {i + 1}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
