import { create } from "zustand";
import { playSound } from "@/utils/audio";
import { AppID, AppWindow, SystemNotification } from "@/types";
import { APPS_REGISTRY } from "@/data/apps-registry";

interface WorkspaceState {
  controlCenterOpen: boolean;
  setControlCenterOpen: (open: boolean) => void;
  phase: "boot" | "lock" | "desktop" | "shutdown";
  setPhase: (phase: "boot" | "lock" | "desktop" | "shutdown") => void;
  
  windows: AppWindow[];
  openApps: AppID[];
  focusedWindowId: AppID | null;
  dockBounceApp: AppID | null;
  dockIconRects: Partial<Record<AppID, { x: number; y: number; width: number; height: number }>>;
  
  theme: "light" | "dark" | "auto" | "midnight" | "black";
  wallpaper: string;
  
  soundVolume: number;
  wifiOn: boolean;
  bluetoothOn: boolean;
  focusModeOn: boolean;
  airdropOn: boolean;
  desktopBrightness: number;
  wallpaperSharpness: number;
  desktopWidgetsEnabled: boolean;
  showDesktopIcons: boolean;
  autoArrangeIcons: boolean;
  dockSize: "small" | "medium" | "large";
  dockMagnification: boolean;
  dockAutoHide: boolean;
  dockShowRunning: boolean;
  startupSoundEnabled: boolean;
  notificationSoundEnabled: boolean;
  portfolioSettings: { certificates: boolean; achievements: boolean; metrics: boolean; screenshots: boolean; };
  performanceMode: "performance" | "balanced" | "quality";
  batteryLevel: number;
  batteryCharging: boolean;
  
  spotlightOpen: boolean;
  commandPaletteOpen: boolean;
  notificationCenterOpen: boolean;
  missionControlOpen: boolean;
  
  notifications: SystemNotification[];
  
  settings: {
    availableForWork: boolean;
    openForCollab: boolean;
  };
  
  // Actions
  openApp: (id: AppID) => void;
  closeApp: (id: AppID) => void;
  minimizeApp: (id: AppID) => void;
  maximizeApp: (id: AppID) => void;
  focusApp: (id: AppID) => void;
  cycleFocus: () => void;
  updateWindowPosition: (id: AppID, position: { x: number; y: number }) => void;
  updateWindowSize: (id: AppID, size: { width: number; height: number }) => void;
  setDockIconRect: (id: AppID, rect: { x: number; y: number; width: number; height: number }) => void;
  
  setTheme: (theme: "light" | "dark" | "auto" | "midnight" | "black") => void;
  setWallpaper: (wallpaper: string) => void;
  setSoundVolume: (volume: number) => void;
  setWifiOn: (on: boolean) => void;
  setBluetoothOn: (on: boolean) => void;
  setFocusModeOn: (on: boolean) => void;
  setAirdropOn: (on: boolean) => void;
  setDesktopBrightness: (brightness: number) => void;
  setWallpaperSharpness: (sharpness: number) => void;
  setDesktopWidgetsEnabled: (enabled: boolean) => void;
  setShowDesktopIcons: (show: boolean) => void;
  setAutoArrangeIcons: (auto: boolean) => void;
  setDockSize: (size: "small" | "medium" | "large") => void;
  setDockMagnification: (mag: boolean) => void;
  setDockAutoHide: (hide: boolean) => void;
  setDockShowRunning: (show: boolean) => void;
  setStartupSoundEnabled: (enabled: boolean) => void;
  setNotificationSoundEnabled: (enabled: boolean) => void;
  setPortfolioSettings: (settings: Partial<{ certificates: boolean; achievements: boolean; metrics: boolean; screenshots: boolean; }>) => void;
  setPerformanceMode: (mode: "performance" | "balanced" | "quality") => void;
  setNotifications: (notifications: SystemNotification[]) => void;
  addNotification: (title: string, message: string, appId?: AppID) => void;
  clearNotifications: () => void;
  
  setSpotlightOpen: (open: boolean) => void;
  setCommandPaletteOpen: (open: boolean) => void;
  setNotificationCenterOpen: (open: boolean) => void;
  setMissionControlOpen: (open: boolean) => void;
  
  toggleAvailableForWork: () => void;
  toggleOpenForCollab: () => void;
  
  restartWorkspace: () => void;
}

const desktopSettingsStorageKey = "portfolio-desktop-control-settings";

const defaultSettings = {
  theme: "dark" as "light" | "dark" | "auto" | "midnight" | "black",
  bluetoothOn: true,
  focusModeOn: false,
  airdropOn: true,
  desktopBrightness: 100,
  wallpaperSharpness: 0,
  desktopWidgetsEnabled: false,
  showDesktopIcons: true,
  autoArrangeIcons: true,
  dockSize: "medium" as "small" | "medium" | "large",
  dockMagnification: false,
  dockAutoHide: false,
  dockShowRunning: true,
  soundVolume: 80,
  startupSoundEnabled: true,
  notificationSoundEnabled: true,
  portfolioSettings: { certificates: true, achievements: true, metrics: true, screenshots: true },
  performanceMode: "balanced" as "performance" | "balanced" | "quality"
};

const readDesktopSettings = () => {
  if (typeof window === "undefined") return defaultSettings;
  try {
    const saved = window.localStorage.getItem(desktopSettingsStorageKey);
    if (!saved) return defaultSettings;
    const parsed = JSON.parse(saved);
    return { ...defaultSettings, ...parsed };
  } catch {
    return defaultSettings;
  }
};

const persistDesktopSettings = (settings: Partial<typeof defaultSettings>) => {
  if (typeof window === "undefined") return;
  try {
    const current = readDesktopSettings();
    window.localStorage.setItem(desktopSettingsStorageKey, JSON.stringify({ ...current, ...settings }));
  } catch {}
};

const initialDesktopSettings = readDesktopSettings();

const windowStatesStorageKey = "portfolio-window-states";

type WindowStateData = { size?: { width: number; height: number }; position?: { x: number; y: number }; isMaximized?: boolean; };

const readWindowStates = (): Record<string, WindowStateData> => {
  if (typeof window === "undefined") return {};
  try {
    const saved = window.localStorage.getItem(windowStatesStorageKey);
    if (!saved) return {};
    return JSON.parse(saved);
  } catch {
    return {};
  }
};

const persistWindowStates = (states: Record<string, WindowStateData>) => {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(windowStatesStorageKey, JSON.stringify(states));
  } catch {}
};

export const useWorkspaceStore = create<WorkspaceState>((set, get) => ({
  controlCenterOpen: false,
  setControlCenterOpen: (open) => set({ controlCenterOpen: open }),
  phase: "boot",
  setPhase: (phase) => set({ phase }),
  
  windows: [],
  openApps: [],
  focusedWindowId: null,
  dockBounceApp: null,
  dockIconRects: {},
  
  theme: initialDesktopSettings.theme,
  wallpaper: "/wallpaper.png",
  
  soundVolume: 80,
  wifiOn: true,
  bluetoothOn: initialDesktopSettings.bluetoothOn,
  focusModeOn: initialDesktopSettings.focusModeOn,
  airdropOn: initialDesktopSettings.airdropOn,
  desktopBrightness: initialDesktopSettings.desktopBrightness,
  wallpaperSharpness: initialDesktopSettings.wallpaperSharpness,
  desktopWidgetsEnabled: initialDesktopSettings.desktopWidgetsEnabled,
  showDesktopIcons: initialDesktopSettings.showDesktopIcons,
  autoArrangeIcons: initialDesktopSettings.autoArrangeIcons,
  dockSize: initialDesktopSettings.dockSize,
  dockMagnification: initialDesktopSettings.dockMagnification,
  dockAutoHide: initialDesktopSettings.dockAutoHide,
  dockShowRunning: initialDesktopSettings.dockShowRunning,
  startupSoundEnabled: initialDesktopSettings.startupSoundEnabled,
  notificationSoundEnabled: initialDesktopSettings.notificationSoundEnabled,
  portfolioSettings: initialDesktopSettings.portfolioSettings,
  performanceMode: initialDesktopSettings.performanceMode,
  batteryLevel: 94,
  batteryCharging: false,
  
  spotlightOpen: false,
  commandPaletteOpen: false,
  notificationCenterOpen: false,
  missionControlOpen: false,
  
  notifications: [
    {
      id: "1",
      title: "Welcome to Dr-D OS",
      message: "Click around or use Spotlight (Cmd + Space) to explore Shaurya's portfolio.",
      timestamp: "Just now"
    },
    {
      id: "2",
      title: "Google Gemini Ambassador",
      message: "Shaurya is officially representing Google Gemini in his college campus!",
      timestamp: "2 hours ago"
    }
  ],
  
  settings: {
    availableForWork: true,
    openForCollab: true
  },
  
  openApp: (id) => {
    playSound("open");
    const { windows, openApps, dockIconRects } = get();
    const appMeta = APPS_REGISTRY[id];
    if (!appMeta) return;
    const animationSource = dockIconRects[id];
    
    // Trigger bounce animation in dock
    set({ dockBounceApp: id });
    setTimeout(() => {
      if (get().dockBounceApp === id) {
        set({ dockBounceApp: null });
      }
    }, 1500);
    
    // Check if app window already exists
    const existingWindow = windows.find((w) => w.id === id);
    
    let updatedWindows = [...windows];
    const updatedOpenApps = [...openApps];
    
    if (existingWindow) {
      // If it exists, make sure it is open, unminimize it, and bring to focus
      updatedWindows = windows.map((w) =>
        w.id === id ? { ...w, isOpen: true, isMinimized: false, animationSource } : w
      );
    } else {
      // Create new window
      const maxZIndex = windows.length > 0 ? Math.max(...windows.map((w) => w.zIndex)) : 0;
      
      // Calculate centered screen position
      let screenWidth = 800;
      let screenHeight = 600;
      if (typeof window !== "undefined") {
        screenWidth = window.innerWidth;
        screenHeight = window.innerHeight;
      }
      
      // Calculate dynamic sizing for JourneyApp
      let initWidth = appMeta.defaultWidth;
      let initHeight = appMeta.defaultHeight;
      if (id === "journey" && typeof window !== "undefined") {
        initWidth = Math.round(window.innerWidth * 0.85);
        initHeight = Math.round(window.innerHeight * 0.80);
      }
      
      const states = readWindowStates();
      if (states[id] && states[id].size) {
        initWidth = states[id].size.width;
        initHeight = states[id].size.height;
      }
      
      // Keep it strictly inside the viewport boundaries
      initWidth = Math.min(initWidth, screenWidth - 40);
      initHeight = Math.min(initHeight, screenHeight - 60);

      let defaultX = Math.max(0, (screenWidth - initWidth) / 2);
      let defaultY = Math.max(30, (screenHeight - initHeight) / 2);
      let initMaximized = false;
      
      if (states[id] && states[id].position) {
        defaultX = states[id].position.x;
        defaultY = states[id].position.y;
      } else if (openApps.length > 0) {
        const topmostWindow = windows.reduce((prev, current) => {
          return (prev.zIndex > current.zIndex) ? prev : current;
        });
        if (topmostWindow && topmostWindow.isOpen) {
          defaultX = topmostWindow.position.x + 32;
          defaultY = topmostWindow.position.y + 24;
        }
      }
      
      if (states[id] && states[id].isMaximized !== undefined) {
        initMaximized = states[id].isMaximized;
      }
      
      // Ensure the window is fully visible on screen
      defaultX = Math.max(0, Math.min(defaultX, screenWidth - initWidth));
      defaultY = Math.max(30, Math.min(defaultY, screenHeight - 72 - initHeight));
      
      const newWindow: AppWindow = {
        id,
        title: appMeta.name,
        isOpen: true,
        isMinimized: false,
        isMaximized: initMaximized,
        position: { x: defaultX, y: defaultY },
        size: { width: initWidth, height: initHeight },
        zIndex: maxZIndex + 1,
        animationSource
      };
      
      updatedWindows.push(newWindow);
      if (!openApps.includes(id)) {
        updatedOpenApps.push(id);
      }
    }
    
    set({
      windows: updatedWindows,
      openApps: updatedOpenApps,
      focusedWindowId: id
    });
    
    // Re-focus z-indexing
    get().focusApp(id);
  },
  
  closeApp: (id) => {
    playSound("close");
    const { windows, openApps, focusedWindowId, dockIconRects } = get();
    const animationSource = dockIconRects[id];
    
    const updatedWindows = windows.map((w) =>
      w.id === id ? { ...w, isOpen: false, animationSource } : w
    );
    const updatedOpenApps = openApps.filter((aId) => aId !== id);
    
    let newFocusedId = focusedWindowId;
    if (focusedWindowId === id) {
      // Find remaining window with highest zIndex
      const remaining = updatedWindows.filter((w) => w.isOpen && !w.isMinimized);
      if (remaining.length > 0) {
        const sorted = [...remaining].sort((a, b) => b.zIndex - a.zIndex);
        newFocusedId = sorted[0].id;
      } else {
        newFocusedId = null;
      }
    }
    
    set({
      windows: updatedWindows,
      openApps: updatedOpenApps,
      focusedWindowId: newFocusedId
    });

    setTimeout(() => {
      const current = get().windows;
      if (current.find((w) => w.id === id && !w.isOpen)) {
        set({ windows: current.filter((w) => w.id !== id) });
      }
    }, 280);
  },
  
  minimizeApp: (id) => {
    const { windows, dockIconRects } = get();
    const animationSource = dockIconRects[id];
    
    const updatedWindows = windows.map((w) =>
      w.id === id ? { ...w, isMinimized: true, animationSource } : w
    );
    
    // Find another window to focus
    const remaining = updatedWindows.filter((w) => w.id !== id && w.isOpen && !w.isMinimized);
    let newFocusedId = null;
    if (remaining.length > 0) {
      const sorted = [...remaining].sort((a, b) => b.zIndex - a.zIndex);
      newFocusedId = sorted[0].id;
    }
    
    set({
      windows: updatedWindows,
      focusedWindowId: newFocusedId
    });
  },
  
  maximizeApp: (id) => {
    const { windows } = get();
    
    let isMaximizedNow = false;
    const updatedWindows = windows.map((w) => {
      if (w.id === id) {
        isMaximizedNow = !w.isMaximized;
        return { ...w, isMaximized: isMaximizedNow };
      }
      return w;
    });
    
    set({
      windows: updatedWindows,
      focusedWindowId: id
    });
    
    const states = readWindowStates();
    if (!states[id]) states[id] = {};
    states[id].isMaximized = isMaximizedNow;
    persistWindowStates(states);
    
    get().focusApp(id);
  },
  
  focusApp: (id) => {
    const { windows } = get();
    const target = windows.find((w) => w.id === id);
    if (!target) return;
    
    const maxZIndex = windows.length > 0 ? Math.max(...windows.map((w) => w.zIndex)) : 0;
    
    // If it's already the highest, just set focused ID
    if (target.zIndex === maxZIndex && get().focusedWindowId === id) {
      return;
    }
    
    const updatedWindows = windows.map((w) =>
      w.id === id ? { ...w, zIndex: maxZIndex + 1 } : w
    );
    
    set({
      windows: updatedWindows,
      focusedWindowId: id
    });
  },

  cycleFocus: () => {
    const { openApps, windows } = get();
    if (openApps.length < 2) return;
    
    const openWindows = windows.filter(w => w.isOpen && !w.isMinimized).sort((a, b) => b.zIndex - a.zIndex);
    if (openWindows.length < 2) return;
    
    // Focus the second most recently focused window (the one below the top window)
    const nextWindowId = openWindows[1].id;
    get().focusApp(nextWindowId);
  },
  
  updateWindowPosition: (id, position) => {
    const { windows } = get();
    
    const updatedWindows = windows.map((w) =>
      w.id === id ? { ...w, position } : w
    );
    
    set({ windows: updatedWindows });
    
    const states = readWindowStates();
    if (!states[id]) states[id] = {};
    states[id].position = position;
    persistWindowStates(states);
  },
  
  updateWindowSize: (id, size) => {
    const { windows } = get();
    
    const updatedWindows = windows.map((w) =>
      w.id === id ? { ...w, size } : w
    );
    
    set({ windows: updatedWindows });
    
    const states = readWindowStates();
    if (!states[id]) states[id] = {};
    states[id].size = size;
    persistWindowStates(states);
  },
  setDockIconRect: (id, rect) => set((state) => ({
    dockIconRects: { ...state.dockIconRects, [id]: rect }
  })),
  
  setTheme: (theme) => { persistDesktopSettings({ theme }); set({ theme }); },
  setWallpaper: (wallpaper) => set({ wallpaper }),
  setSoundVolume: (soundVolume) => { persistDesktopSettings({ soundVolume }); set({ soundVolume }); },
  setWifiOn: (wifiOn) => set({ wifiOn }),
  setBluetoothOn: (bluetoothOn) => { persistDesktopSettings({ bluetoothOn }); set({ bluetoothOn }); },
  setFocusModeOn: (focusModeOn) => { persistDesktopSettings({ focusModeOn }); set({ focusModeOn }); },
  setAirdropOn: (airdropOn) => { persistDesktopSettings({ airdropOn }); set({ airdropOn }); },
  setDesktopBrightness: (desktopBrightness) => { persistDesktopSettings({ desktopBrightness }); set({ desktopBrightness }); },
  setWallpaperSharpness: (wallpaperSharpness) => { persistDesktopSettings({ wallpaperSharpness }); set({ wallpaperSharpness }); },
  setDesktopWidgetsEnabled: (desktopWidgetsEnabled) => { persistDesktopSettings({ desktopWidgetsEnabled }); set({ desktopWidgetsEnabled }); },
  setShowDesktopIcons: (showDesktopIcons) => { persistDesktopSettings({ showDesktopIcons }); set({ showDesktopIcons }); },
  setAutoArrangeIcons: (autoArrangeIcons) => { persistDesktopSettings({ autoArrangeIcons }); set({ autoArrangeIcons }); },
  setDockSize: (dockSize) => { persistDesktopSettings({ dockSize }); set({ dockSize }); },
  setDockMagnification: (dockMagnification) => { persistDesktopSettings({ dockMagnification }); set({ dockMagnification }); },
  setDockAutoHide: (dockAutoHide) => { persistDesktopSettings({ dockAutoHide }); set({ dockAutoHide }); },
  setDockShowRunning: (dockShowRunning) => { persistDesktopSettings({ dockShowRunning }); set({ dockShowRunning }); },
  setStartupSoundEnabled: (startupSoundEnabled) => { persistDesktopSettings({ startupSoundEnabled }); set({ startupSoundEnabled }); },
  setNotificationSoundEnabled: (notificationSoundEnabled) => { persistDesktopSettings({ notificationSoundEnabled }); set({ notificationSoundEnabled }); },
  setPortfolioSettings: (settings) => set((state) => {
    const portfolioSettings = { ...state.portfolioSettings, ...settings };
    persistDesktopSettings({ portfolioSettings });
    return { portfolioSettings };
  }),
  setPerformanceMode: (performanceMode) => { persistDesktopSettings({ performanceMode }); set({ performanceMode }); },
  
  setNotifications: (notifications) => set({ notifications }),
  addNotification: (title, message, appId) => {
    const newNotif: SystemNotification = {
      id: Math.random().toString(36).substr(2, 9),
      title,
      message,
      timestamp: "Just now",
      appId
    };
    set((state) => ({
      notifications: [newNotif, ...state.notifications]
    }));
  },
  clearNotifications: () => set({ notifications: [] }),
  
  setSpotlightOpen: (spotlightOpen) => set({ spotlightOpen, commandPaletteOpen: false, controlCenterOpen: false }),
  setCommandPaletteOpen: (commandPaletteOpen) => set({ commandPaletteOpen, spotlightOpen: false }),
  setNotificationCenterOpen: (notificationCenterOpen) => set({ notificationCenterOpen }),
  setMissionControlOpen: (missionControlOpen) => set({ missionControlOpen }),
  
  toggleAvailableForWork: () => set((state) => ({
    settings: { ...state.settings, availableForWork: !state.settings.availableForWork }
  })),
  toggleOpenForCollab: () => set((state) => ({
    settings: { ...state.settings, openForCollab: !state.settings.openForCollab }
  })),
  
  restartWorkspace: () => {
    set({
      phase: "shutdown",
      windows: [],
      openApps: [],
      focusedWindowId: null,
      dockBounceApp: null,
      spotlightOpen: false,
      commandPaletteOpen: false,
      notificationCenterOpen: false
    });
  }
}));
