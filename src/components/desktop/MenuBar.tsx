"use client";

import React, { useState, useEffect, useRef } from "react";
import { useWorkspaceStore } from "@/stores/workspace-store";
import { useFinderStore } from "@/stores/finder-store";
import Image from "next/image";
import { 
  Wifi, WifiOff, Volume2, VolumeX, Battery, BatteryCharging, 
  Search, Sun, Moon, Bell, Settings as SettingsIcon,
  Unlock, RotateCcw, SlidersHorizontal, Bluetooth, BluetoothOff, PowerOff, MoonStar
} from "lucide-react";
import { FinderSection } from "@/types";

interface MenuBarProps {
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
}

export const MenuBar: React.FC<MenuBarProps> = ({ isFullscreen, onToggleFullscreen }) => {
  const {
    theme, setTheme, wifiOn, setWifiOn, soundVolume, setSoundVolume,
    bluetoothOn, setBluetoothOn, desktopBrightness, setDesktopBrightness,
    wallpaperSharpness, setWallpaperSharpness, desktopWidgetsEnabled, setDesktopWidgetsEnabled,
    batteryLevel, batteryCharging, setPhase, restartWorkspace, openApp, closeApp,
    setSpotlightOpen, setNotificationCenterOpen, notificationCenterOpen,
    notifications, focusedWindowId, minimizeApp, maximizeApp
  } = useWorkspaceStore();

  const setActiveSection = useFinderStore((state) => state.setActiveSection);

  const [timeStr, setTimeStr] = useState("");
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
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
        { label: "About This Mac", action: () => openApp("settings") },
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
          onClick={() => setSpotlightOpen(true)}
          className="hover:bg-white/12 p-1 rounded cursor-pointer transition-colors"
          title="Spotlight Search (Cmd + Space)"
        >
          <Search className="w-3.5 h-3.5" />
        </button>

        <div className="relative">
          <button
            onClick={() => toggleDropdown("Control Center")}
            className={`hover:bg-white/12 p-1 rounded cursor-pointer transition-colors ${
              activeDropdown === "Control Center" ? "bg-white/18" : ""
            }`}
            title="Control Center"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
          </button>

          {activeDropdown === "Control Center" && (
            <div className="absolute right-0 top-7 w-[318px] rounded-[18px] border border-white/18 bg-neutral-950/72 p-3 text-white shadow-[0_24px_70px_rgba(0,0,0,0.42)] backdrop-blur-2xl backdrop-saturate-200">
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => setWifiOn(!wifiOn)}
                  className={`flex items-center gap-2 rounded-[14px] p-3 text-left transition ${
                    wifiOn ? "bg-sky-500 text-white" : "bg-white/10 text-white/72 hover:bg-white/14"
                  }`}
                >
                  {wifiOn ? <Wifi className="h-4 w-4" /> : <WifiOff className="h-4 w-4" />}
                  <span className="text-[13px] font-semibold">Wi-Fi</span>
                </button>
                <button
                  onClick={() => setBluetoothOn(!bluetoothOn)}
                  className={`flex items-center gap-2 rounded-[14px] p-3 text-left transition ${
                    bluetoothOn ? "bg-sky-500 text-white" : "bg-white/10 text-white/72 hover:bg-white/14"
                  }`}
                >
                  {bluetoothOn ? <Bluetooth className="h-4 w-4" /> : <BluetoothOff className="h-4 w-4" />}
                  <span className="text-[13px] font-semibold">Bluetooth</span>
                </button>
              </div>

              <div className="mt-3 rounded-[14px] bg-white/10 p-3">
                <div className="mb-2 flex items-center justify-between text-[12px] font-semibold text-white/84">
                  <span>Display</span>
                  <span className="tabular-nums">{desktopBrightness}%</span>
                </div>
                <input
                  type="range"
                  min="50"
                  max="125"
                  step="25"
                  value={desktopBrightness}
                  onChange={(e) => setDesktopBrightness(Number(e.target.value))}
                  className="w-full accent-white"
                />
              </div>

              <div className="mt-2 rounded-[14px] bg-white/10 p-3">
                <div className="mb-2 flex items-center justify-between text-[12px] font-semibold text-white/84">
                  <span>Sound</span>
                  <span className="tabular-nums">{soundVolume}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  step="1"
                  value={soundVolume}
                  onChange={(e) => setSoundVolume(Number(e.target.value))}
                  className="w-full accent-white"
                />
              </div>

              <div className="mt-2 rounded-[14px] bg-white/10 p-3">
                <div className="mb-2 flex items-center justify-between text-[12px] font-semibold text-white/84">
                  <span>Wallpaper Sharpness</span>
                  <span className="tabular-nums">{wallpaperSharpness}px</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="2"
                  step="1"
                  value={wallpaperSharpness}
                  onChange={(e) => setWallpaperSharpness(Number(e.target.value))}
                  className="w-full accent-white"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-2 mt-2">
                <button
                  onClick={() => setDesktopWidgetsEnabled(!desktopWidgetsEnabled)}
                  className={`flex flex-col gap-1 items-start justify-center rounded-[14px] p-3 text-[13px] font-semibold transition ${
                    desktopWidgetsEnabled ? "bg-sky-500 text-white" : "bg-white/10 text-white/78 hover:bg-white/14"
                  }`}
                >
                  <span className="text-xs font-semibold">Widgets</span>
                  <span className="text-[10px] font-normal opacity-80">{desktopWidgetsEnabled ? "On" : "Off"}</span>
                </button>
                <button
                  onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                  className={`flex flex-col gap-1 items-start justify-center rounded-[14px] p-3 text-[13px] font-semibold transition bg-white/10 text-white/78 hover:bg-white/14`}
                >
                  <span className="text-xs font-semibold">Appearance</span>
                  <span className="text-[10px] font-normal opacity-80">{theme === "dark" ? "Dark Mode" : "Light Mode"}</span>
                </button>
              </div>
            </div>
          )}
        </div>

        <button
          onClick={() => setWifiOn(!wifiOn)}
          className="hover:bg-white/12 p-1 rounded cursor-pointer transition-colors"
          title={wifiOn ? "Wi-Fi Connected" : "Wi-Fi Off"}
        >
          {wifiOn ? <Wifi className="w-3.5 h-3.5" /> : <WifiOff className="w-3.5 h-3.5 opacity-55" />}
        </button>

        <div className="relative group flex items-center">
          <button
            onClick={() => setSoundVolume(soundVolume > 0 ? 0 : 80)}
            className="hover:bg-white/12 p-1 rounded cursor-pointer transition-colors"
          >
            {soundVolume > 0 ? (
              <Volume2 className="w-3.5 h-3.5" />
            ) : (
              <VolumeX className="w-3.5 h-3.5 opacity-55" />
            )}
          </button>
          {/* Quick Slider on Hover */}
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
          className="hover:bg-white/12 p-1 rounded cursor-pointer transition-colors"
          title="Toggle Light/Dark Theme"
        >
          {theme === "dark" ? (
            <Sun className="w-3.5 h-3.5 text-yellow-400" />
          ) : (
            <Moon className="w-3.5 h-3.5" />
          )}
        </button>

        <div className="flex items-center gap-1" title={batteryCharging ? "Charging" : `${batteryLevel}% Remaining`}>
          {batteryCharging ? (
            <BatteryCharging className="w-4 h-4 text-emerald-400 animate-pulse" />
          ) : (
            <Battery className="w-4 h-4 rotate-90 scale-85 origin-center" />
          )}
          <span className="tabular-nums pr-0.5">{batteryLevel}%</span>
        </div>

        <button
          onClick={() => setNotificationCenterOpen(!notificationCenterOpen)}
          className={`hover:bg-white/12 p-1 rounded cursor-pointer transition-colors relative ${
            notificationCenterOpen ? "bg-white/18" : ""
          }`}
        >
          <Bell className="w-3.5 h-3.5" />
          {notifications.length > 0 && (
            <span className="absolute top-0.5 right-0.5 w-1.5 h-1.5 bg-rose-500 rounded-full" />
          )}
        </button>

        <div className="text-[11px] font-medium tracking-tight pl-0.5 select-all cursor-default text-white tabular-nums">
          {timeStr}
        </div>
      </div>
    </div>
  );
};
