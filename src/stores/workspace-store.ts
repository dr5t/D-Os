import { create } from "zustand";
import { AppID, AppWindow, SystemNotification } from "@/types";
import { APPS_REGISTRY } from "@/data/apps-registry";

interface WorkspaceState {
  phase: "boot" | "lock" | "desktop" | "shutdown";
  setPhase: (phase: "boot" | "lock" | "desktop" | "shutdown") => void;
  
  windows: AppWindow[];
  openApps: AppID[];
  focusedWindowId: AppID | null;
  dockBounceApp: AppID | null;
  dockIconRects: Partial<Record<AppID, { x: number; y: number; width: number; height: number }>>;
  
  theme: "light" | "dark";
  wallpaper: string;
  
  soundVolume: number;
  wifiOn: boolean;
  bluetoothOn: boolean;
  desktopBrightness: number;
  wallpaperSharpness: number;
  desktopWidgetsEnabled: boolean;
  batteryLevel: number;
  batteryCharging: boolean;
  
  spotlightOpen: boolean;
  commandPaletteOpen: boolean;
  notificationCenterOpen: boolean;
  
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
  updateWindowPosition: (id: AppID, position: { x: number; y: number }) => void;
  updateWindowSize: (id: AppID, size: { width: number; height: number }) => void;
  setDockIconRect: (id: AppID, rect: { x: number; y: number; width: number; height: number }) => void;
  
  setTheme: (theme: "light" | "dark") => void;
  setWallpaper: (wallpaper: string) => void;
  setSoundVolume: (volume: number) => void;
  setWifiOn: (on: boolean) => void;
  setBluetoothOn: (on: boolean) => void;
  setDesktopBrightness: (brightness: number) => void;
  setWallpaperSharpness: (sharpness: number) => void;
  setDesktopWidgetsEnabled: (enabled: boolean) => void;
  setNotifications: (notifications: SystemNotification[]) => void;
  addNotification: (title: string, message: string, appId?: AppID) => void;
  clearNotifications: () => void;
  
  setSpotlightOpen: (open: boolean) => void;
  setCommandPaletteOpen: (open: boolean) => void;
  setNotificationCenterOpen: (open: boolean) => void;
  
  toggleAvailableForWork: () => void;
  toggleOpenForCollab: () => void;
  
  restartWorkspace: () => void;
}

const desktopSettingsStorageKey = "portfolio-desktop-control-settings";

const readDesktopSettings = () => {
  if (typeof window === "undefined") {
    return {
      bluetoothOn: true,
      desktopBrightness: 100,
      wallpaperSharpness: 0,
      desktopWidgetsEnabled: false
    };
  }

  try {
    const saved = window.localStorage.getItem(desktopSettingsStorageKey);
    if (!saved) {
      return {
        bluetoothOn: true,
        desktopBrightness: 100,
        wallpaperSharpness: 0,
        desktopWidgetsEnabled: false
      };
    }

    const parsed = JSON.parse(saved) as Partial<{
      bluetoothOn: boolean;
      desktopBrightness: number;
      wallpaperSharpness: number;
      desktopWidgetsEnabled: boolean;
    }>;

    return {
      bluetoothOn: parsed.bluetoothOn ?? true,
      desktopBrightness: parsed.desktopBrightness ?? 100,
      wallpaperSharpness: parsed.wallpaperSharpness ?? 0,
      desktopWidgetsEnabled: parsed.desktopWidgetsEnabled ?? false
    };
  } catch {
    return {
      bluetoothOn: true,
      desktopBrightness: 100,
      wallpaperSharpness: 0,
      desktopWidgetsEnabled: false
    };
  }
};

const persistDesktopSettings = (settings: {
  bluetoothOn: boolean;
  desktopBrightness: number;
  wallpaperSharpness: number;
  desktopWidgetsEnabled: boolean;
}) => {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(desktopSettingsStorageKey, JSON.stringify(settings));
};

const initialDesktopSettings = readDesktopSettings();

export const useWorkspaceStore = create<WorkspaceState>((set, get) => ({
  phase: "boot",
  setPhase: (phase) => set({ phase }),
  
  windows: [],
  openApps: [],
  focusedWindowId: null,
  dockBounceApp: null,
  dockIconRects: {},
  
  theme: "dark",
  wallpaper: "joker", // default wallpaper option
  
  soundVolume: 80,
  wifiOn: true,
  bluetoothOn: initialDesktopSettings.bluetoothOn,
  desktopBrightness: initialDesktopSettings.desktopBrightness,
  wallpaperSharpness: initialDesktopSettings.wallpaperSharpness,
  desktopWidgetsEnabled: initialDesktopSettings.desktopWidgetsEnabled,
  batteryLevel: 94,
  batteryCharging: false,
  
  spotlightOpen: false,
  commandPaletteOpen: false,
  notificationCenterOpen: false,
  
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
    const { windows, openApps, dockIconRects } = get();
    const appMeta = APPS_REGISTRY[id];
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
      
      const defaultX = Math.max(50, (screenWidth - appMeta.defaultWidth) / 2 + (windows.length * 20) % 100);
      const defaultY = Math.max(50, (screenHeight - appMeta.defaultHeight) / 2 + (windows.length * 20) % 100);
      
      const newWindow: AppWindow = {
        id,
        title: appMeta.name,
        isOpen: true,
        isMinimized: false,
        isMaximized: false,
        position: { x: defaultX, y: defaultY },
        size: { width: appMeta.defaultWidth, height: appMeta.defaultHeight },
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
    
    const updatedWindows = windows.map((w) =>
      w.id === id ? { ...w, isMaximized: !w.isMaximized } : w
    );
    
    set({
      windows: updatedWindows,
      focusedWindowId: id
    });
    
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
  
  updateWindowPosition: (id, position) => {
    const { windows } = get();
    
    const updatedWindows = windows.map((w) =>
      w.id === id ? { ...w, position } : w
    );
    
    set({ windows: updatedWindows });
  },
  
  updateWindowSize: (id, size) => {
    const { windows } = get();
    
    const updatedWindows = windows.map((w) =>
      w.id === id ? { ...w, size } : w
    );
    
    set({ windows: updatedWindows });
  },
  setDockIconRect: (id, rect) => set((state) => ({
    dockIconRects: { ...state.dockIconRects, [id]: rect }
  })),
  
  setTheme: (theme) => set({ theme }),
  setWallpaper: (wallpaper) => set({ wallpaper }),
  setSoundVolume: (soundVolume) => set({ soundVolume }),
  setWifiOn: (wifiOn) => set({ wifiOn }),
  setBluetoothOn: (bluetoothOn) => set((state) => {
    const next = { ...state, bluetoothOn };
    persistDesktopSettings({
      bluetoothOn,
      desktopBrightness: state.desktopBrightness,
      wallpaperSharpness: state.wallpaperSharpness,
      desktopWidgetsEnabled: state.desktopWidgetsEnabled
    });
    return { bluetoothOn: next.bluetoothOn };
  }),
  setDesktopBrightness: (desktopBrightness) => set((state) => {
    persistDesktopSettings({
      bluetoothOn: state.bluetoothOn,
      desktopBrightness,
      wallpaperSharpness: state.wallpaperSharpness,
      desktopWidgetsEnabled: state.desktopWidgetsEnabled
    });
    return { desktopBrightness };
  }),
  setWallpaperSharpness: (wallpaperSharpness) => set((state) => {
    persistDesktopSettings({
      bluetoothOn: state.bluetoothOn,
      desktopBrightness: state.desktopBrightness,
      wallpaperSharpness,
      desktopWidgetsEnabled: state.desktopWidgetsEnabled
    });
    return { wallpaperSharpness };
  }),
  setDesktopWidgetsEnabled: (desktopWidgetsEnabled) => set((state) => {
    persistDesktopSettings({
      bluetoothOn: state.bluetoothOn,
      desktopBrightness: state.desktopBrightness,
      wallpaperSharpness: state.wallpaperSharpness,
      desktopWidgetsEnabled
    });
    return { desktopWidgetsEnabled };
  }),
  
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
  
  setSpotlightOpen: (spotlightOpen) => set({ spotlightOpen, commandPaletteOpen: false }),
  setCommandPaletteOpen: (commandPaletteOpen) => set({ commandPaletteOpen, spotlightOpen: false }),
  setNotificationCenterOpen: (notificationCenterOpen) => set({ notificationCenterOpen }),
  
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
