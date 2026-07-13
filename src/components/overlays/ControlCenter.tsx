import React, { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useWorkspaceStore } from "@/stores/workspace-store";
import { 
  Wifi, 
  Bluetooth, 
  Moon, 
  Share, 
  Sun, 
  Monitor, 
  MonitorOff, 
  Volume2, 
  LayoutDashboard, 
  Settings2, 
  Maximize, 
  EyeOff, 
  Settings, 
  Zap, 
  Briefcase
} from "lucide-react";

export const ControlCenter: React.FC = () => {
  const { 
    controlCenterOpen, setControlCenterOpen,
    wifiOn, setWifiOn,
    bluetoothOn, setBluetoothOn,
    focusModeOn, setFocusModeOn,
    airdropOn, setAirdropOn,
    desktopBrightness, setDesktopBrightness,
    wallpaperSharpness, setWallpaperSharpness,
    soundVolume, setSoundVolume,
    theme, setTheme,
    desktopWidgetsEnabled, setDesktopWidgetsEnabled,
    showDesktopIcons, setShowDesktopIcons,
    autoArrangeIcons, setAutoArrangeIcons,
    dockSize, setDockSize,
    dockMagnification, setDockMagnification,
    dockAutoHide, setDockAutoHide,
    dockShowRunning, setDockShowRunning,
    startupSoundEnabled, setStartupSoundEnabled,
    notificationSoundEnabled, setNotificationSoundEnabled,
    portfolioSettings, setPortfolioSettings,
    performanceMode, setPerformanceMode,
    openApp
  } = useWorkspaceStore();

  const ref = useRef<HTMLDivElement>(null);

  // Close when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      // Ignore clicks on the top menu bar (which is 28px tall usually)
      if (e.clientY < 30) return;
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setControlCenterOpen(false);
      }
    };
    if (controlCenterOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [controlCenterOpen, setControlCenterOpen]);

  // Framer motion variants respecting reduce-motion
  const isReducedMotion = performanceMode === "performance";
  const transition = isReducedMotion ? { duration: 0 } : { type: "spring" as const, damping: 25, stiffness: 300, mass: 0.8 };

  return (
    <AnimatePresence>
      {controlCenterOpen && (
        <motion.div
          ref={ref}
          initial={{ opacity: 0, scale: 0.95, y: -10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -10 }}
          transition={transition}
          className="fixed top-9 right-2 w-[380px] sm:w-[400px] z-[9999] rounded-2xl p-4 shadow-2xl border 
            bg-white/40 dark:bg-[#1e1e1e]/40 border-white/40 dark:border-white/10
            backdrop-blur-3xl saturate-200 text-sm select-none"
        >
          {/* Main Grid container */}
          <div className="flex flex-col gap-3 h-[calc(100vh-120px)] max-h-[800px] overflow-y-auto pr-1 pb-4
            [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:bg-black/10 dark:[&::-webkit-scrollbar-thumb]:bg-white/10 [&::-webkit-scrollbar-thumb]:rounded-full"
          >

            {/* Section 1: Connectivity (2x2 Grid) */}
            <div className="grid grid-cols-2 gap-3">
              {/* Wi-Fi & Bluetooth Left Col */}
              <div className="bg-white/50 dark:bg-black/30 rounded-xl p-3 flex flex-col gap-3 shadow-sm border border-white/20 dark:border-white/5">
                <div 
                  className="flex items-center gap-3 cursor-pointer group"
                  onClick={() => setWifiOn(!wifiOn)}
                >
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${wifiOn ? 'bg-blue-500 text-white shadow-sm' : 'bg-neutral-200 dark:bg-white/10 text-neutral-500 dark:text-neutral-400'}`}>
                    <Wifi className="w-4 h-4" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-semibold text-neutral-800 dark:text-neutral-200 leading-tight">Wi-Fi</span>
                    <span className="text-[11px] text-neutral-500 dark:text-neutral-400">{wifiOn ? 'Home Network' : 'Off'}</span>
                  </div>
                </div>

                <div 
                  className="flex items-center gap-3 cursor-pointer group"
                  onClick={() => setBluetoothOn(!bluetoothOn)}
                >
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${bluetoothOn ? 'bg-blue-500 text-white shadow-sm' : 'bg-neutral-200 dark:bg-white/10 text-neutral-500 dark:text-neutral-400'}`}>
                    <Bluetooth className="w-4 h-4" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-semibold text-neutral-800 dark:text-neutral-200 leading-tight">Bluetooth</span>
                    <span className="text-[11px] text-neutral-500 dark:text-neutral-400">{bluetoothOn ? 'On' : 'Off'}</span>
                  </div>
                </div>
              </div>

              {/* Airdrop & Focus Right Col */}
              <div className="bg-white/50 dark:bg-black/30 rounded-xl p-3 flex flex-col gap-3 shadow-sm border border-white/20 dark:border-white/5">
                <div 
                  className="flex items-center gap-3 cursor-pointer group"
                  onClick={() => setAirdropOn(!airdropOn)}
                >
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${airdropOn ? 'bg-blue-500 text-white shadow-sm' : 'bg-neutral-200 dark:bg-white/10 text-neutral-500 dark:text-neutral-400'}`}>
                    <Share className="w-4 h-4" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-semibold text-neutral-800 dark:text-neutral-200 leading-tight">AirDrop</span>
                    <span className="text-[11px] text-neutral-500 dark:text-neutral-400">{airdropOn ? 'Contacts Only' : 'Off'}</span>
                  </div>
                </div>

                <div 
                  className="flex items-center gap-3 cursor-pointer group"
                  onClick={() => setFocusModeOn(!focusModeOn)}
                >
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${focusModeOn ? 'bg-indigo-500 text-white shadow-sm' : 'bg-neutral-200 dark:bg-white/10 text-neutral-500 dark:text-neutral-400'}`}>
                    <Moon className="w-4 h-4" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-semibold text-neutral-800 dark:text-neutral-200 leading-tight">Focus</span>
                    <span className="text-[11px] text-neutral-500 dark:text-neutral-400">{focusModeOn ? 'Do Not Disturb' : 'Off'}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Section 2: Display & Sound */}
            <div className="bg-white/50 dark:bg-black/30 rounded-xl p-4 flex flex-col gap-4 shadow-sm border border-white/20 dark:border-white/5">
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-xs text-neutral-600 dark:text-neutral-400">Display</span>
                </div>
                <div className="flex items-center gap-3 bg-white/40 dark:bg-black/40 rounded-full p-1 pl-3 border border-white/20 dark:border-white/5 shadow-inner">
                  <Sun className="w-4 h-4 text-neutral-500 dark:text-neutral-400" />
                  <input 
                    type="range" 
                    min="20" max="100" 
                    value={desktopBrightness} 
                    onChange={(e) => setDesktopBrightness(Number(e.target.value))}
                    className="w-full h-1.5 bg-neutral-200 dark:bg-neutral-700 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:shadow-md"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-xs text-neutral-600 dark:text-neutral-400">Wallpaper Sharpness</span>
                </div>
                <div className="flex items-center gap-3 bg-white/40 dark:bg-black/40 rounded-full p-1 pl-3 border border-white/20 dark:border-white/5 shadow-inner">
                  <EyeOff className="w-4 h-4 text-neutral-500 dark:text-neutral-400" />
                  <input 
                    type="range" 
                    min="0" max="20" 
                    value={wallpaperSharpness} 
                    onChange={(e) => setWallpaperSharpness(Number(e.target.value))}
                    className="w-full h-1.5 bg-neutral-200 dark:bg-neutral-700 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:shadow-md"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-xs text-neutral-600 dark:text-neutral-400">Sound</span>
                </div>
                <div className="flex items-center gap-3 bg-white/40 dark:bg-black/40 rounded-full p-1 pl-3 border border-white/20 dark:border-white/5 shadow-inner">
                  <Volume2 className="w-4 h-4 text-neutral-500 dark:text-neutral-400" />
                  <input 
                    type="range" 
                    min="0" max="100" 
                    value={soundVolume} 
                    onChange={(e) => setSoundVolume(Number(e.target.value))}
                    className="w-full h-1.5 bg-neutral-200 dark:bg-neutral-700 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:shadow-md"
                  />
                </div>
              </div>
            </div>

            {/* Section 3: Appearance */}
            <div className="bg-white/50 dark:bg-black/30 rounded-xl p-3 flex flex-col gap-3 shadow-sm border border-white/20 dark:border-white/5">
              <span className="font-medium text-xs text-neutral-600 dark:text-neutral-400 pl-1">Appearance</span>
              <div className="grid grid-cols-2 gap-2">
                {['light', 'dark', 'auto', 'midnight', 'black'].map((t) => (
                  <button
                    key={t}
                    onClick={() => setTheme(t as any)}
                    className={`py-1.5 rounded-lg border capitalize transition-all ${theme === t ? 'bg-blue-500 text-white border-blue-500 shadow-md' : 'bg-white/40 dark:bg-black/40 border-black/5 dark:border-white/5 hover:bg-white/60 dark:hover:bg-white/10'}`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* Section 4: Desktop Controls */}
            <div className="bg-white/50 dark:bg-black/30 rounded-xl p-3 flex flex-col gap-2 shadow-sm border border-white/20 dark:border-white/5">
              <span className="font-medium text-xs text-neutral-600 dark:text-neutral-400 pl-1">Desktop & Screen</span>
              
              <div className="flex items-center justify-between px-1 py-1">
                <span>Show Desktop Icons</span>
                <Toggle checked={showDesktopIcons} onChange={(v) => setShowDesktopIcons(v)} />
              </div>
              <div className="flex items-center justify-between px-1 py-1">
                <span>Auto Arrange Icons</span>
                <Toggle checked={autoArrangeIcons} onChange={(v) => setAutoArrangeIcons(v)} />
              </div>
              <div className="flex items-center justify-between px-1 py-1">
                <span>Show Widgets</span>
                <Toggle checked={desktopWidgetsEnabled} onChange={(v) => setDesktopWidgetsEnabled(v)} />
              </div>
            </div>

            {/* Section 5: Dock Settings */}
            <div className="bg-white/50 dark:bg-black/30 rounded-xl p-3 flex flex-col gap-2 shadow-sm border border-white/20 dark:border-white/5">
              <span className="font-medium text-xs text-neutral-600 dark:text-neutral-400 pl-1">Dock</span>
              
              <div className="flex items-center justify-between px-1 py-1">
                <span>Dock Size</span>
                <div className="flex bg-black/10 dark:bg-white/10 rounded-lg p-0.5">
                  {['small', 'medium', 'large'].map(s => (
                    <button key={s} onClick={() => setDockSize(s as any)} className={`px-2 py-0.5 rounded-md capitalize text-xs transition-colors ${dockSize === s ? 'bg-white dark:bg-white/20 shadow-sm' : 'hover:bg-black/5 dark:hover:bg-white/5'}`}>
                      {s}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex items-center justify-between px-1 py-1">
                <span>Magnification</span>
                <Toggle checked={dockMagnification} onChange={(v) => setDockMagnification(v)} />
              </div>
              <div className="flex items-center justify-between px-1 py-1">
                <span>Auto-Hide</span>
                <Toggle checked={dockAutoHide} onChange={(v) => setDockAutoHide(v)} />
              </div>
              <div className="flex items-center justify-between px-1 py-1">
                <span>Running Indicators</span>
                <Toggle checked={dockShowRunning} onChange={(v) => setDockShowRunning(v)} />
              </div>
            </div>

            {/* Section 6: Performance & Sounds */}
            <div className="bg-white/50 dark:bg-black/30 rounded-xl p-3 flex flex-col gap-2 shadow-sm border border-white/20 dark:border-white/5">
              <span className="font-medium text-xs text-neutral-600 dark:text-neutral-400 pl-1">Performance & Audio</span>
              
              <div className="flex items-center justify-between px-1 py-1">
                <span>System Mode</span>
                <select 
                  value={performanceMode} 
                  onChange={(e) => setPerformanceMode(e.target.value as any)}
                  className="bg-black/5 dark:bg-white/10 border border-black/10 dark:border-white/10 rounded-lg px-2 py-1 outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="performance">Performance</option>
                  <option value="balanced">Balanced</option>
                  <option value="quality">Quality</option>
                </select>
              </div>
              <div className="flex items-center justify-between px-1 py-1">
                <span>Startup Sound</span>
                <Toggle checked={startupSoundEnabled} onChange={(v) => setStartupSoundEnabled(v)} />
              </div>
            </div>

            {/* System Settings Button */}
            <button 
              onClick={() => {
                setControlCenterOpen(false);
                openApp('settings');
              }}
              className="mt-1 w-full bg-white/60 dark:bg-white/10 hover:bg-white dark:hover:bg-white/20 text-neutral-800 dark:text-white py-2.5 rounded-xl font-medium shadow-sm transition-colors border border-black/5 dark:border-white/5 flex justify-center items-center gap-2"
            >
              <Settings className="w-4 h-4" /> System Settings...
            </button>
            
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const Toggle = ({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) => {
  return (
    <button
      onClick={() => onChange(!checked)}
      className={`w-10 h-6 rounded-full p-0.5 transition-colors ${checked ? 'bg-blue-500' : 'bg-neutral-300 dark:bg-neutral-600'}`}
    >
      <motion.div
        animate={{ x: checked ? 16 : 0 }}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
        className="w-5 h-5 bg-white rounded-full shadow-sm"
      />
    </button>
  );
};
