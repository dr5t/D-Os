/* eslint-disable */
const fs = require('fs');
const path = require('path');

const file = path.join(__dirname, 'src/stores/workspace-store.ts');
let content = fs.readFileSync(file, 'utf-8');

// 1. Update WorkspaceState
content = content.replace(
  /interface WorkspaceState \{/,
  `interface WorkspaceState {\n  controlCenterOpen: boolean;\n  setControlCenterOpen: (open: boolean) => void;`
);

content = content.replace(
  /theme: "light" \| "dark";/,
  `theme: "light" | "dark" | "auto" | "midnight" | "black";`
);

content = content.replace(
  /bluetoothOn: boolean;\n  desktopBrightness: number;/,
  `bluetoothOn: boolean;\n  focusModeOn: boolean;\n  airdropOn: boolean;\n  desktopBrightness: number;`
);

content = content.replace(
  /desktopWidgetsEnabled: boolean;/,
  `desktopWidgetsEnabled: boolean;\n  showDesktopIcons: boolean;\n  autoArrangeIcons: boolean;\n  dockSize: "small" | "medium" | "large";\n  dockMagnification: boolean;\n  dockAutoHide: boolean;\n  dockShowRunning: boolean;\n  startupSoundEnabled: boolean;\n  notificationSoundEnabled: boolean;\n  portfolioSettings: { certificates: boolean; achievements: boolean; metrics: boolean; screenshots: boolean; };\n  performanceMode: "performance" | "balanced" | "quality";`
);

content = content.replace(
  /setTheme: \(theme: "light" \| "dark"\) => void;/,
  `setTheme: (theme: "light" | "dark" | "auto" | "midnight" | "black") => void;`
);

content = content.replace(
  /setBluetoothOn: \(on: boolean\) => void;/,
  `setBluetoothOn: (on: boolean) => void;\n  setFocusModeOn: (on: boolean) => void;\n  setAirdropOn: (on: boolean) => void;`
);

content = content.replace(
  /setDesktopWidgetsEnabled: \(enabled: boolean\) => void;/,
  `setDesktopWidgetsEnabled: (enabled: boolean) => void;\n  setShowDesktopIcons: (show: boolean) => void;\n  setAutoArrangeIcons: (auto: boolean) => void;\n  setDockSize: (size: "small" | "medium" | "large") => void;\n  setDockMagnification: (mag: boolean) => void;\n  setDockAutoHide: (hide: boolean) => void;\n  setDockShowRunning: (show: boolean) => void;\n  setStartupSoundEnabled: (enabled: boolean) => void;\n  setNotificationSoundEnabled: (enabled: boolean) => void;\n  setPortfolioSettings: (settings: Partial<{ certificates: boolean; achievements: boolean; metrics: boolean; screenshots: boolean; }>) => void;\n  setPerformanceMode: (mode: "performance" | "balanced" | "quality") => void;`
);

// 2. Replace the local storage logic completely
const persistLogicRegex = /const desktopSettingsStorageKey[\s\S]*?const initialDesktopSettings = readDesktopSettings\(\);/;

const newPersistLogic = `const desktopSettingsStorageKey = "portfolio-desktop-control-settings";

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

const initialDesktopSettings = readDesktopSettings();`;

content = content.replace(persistLogicRegex, newPersistLogic);

// 3. Add initial state and setters
content = content.replace(
  /export const useWorkspaceStore = create<WorkspaceState>\(\(set, get\) => \(\{/,
  `export const useWorkspaceStore = create<WorkspaceState>((set, get) => ({\n  controlCenterOpen: false,\n  setControlCenterOpen: (open) => set({ controlCenterOpen: open }),`
);

content = content.replace(
  /theme: "dark",/,
  `theme: initialDesktopSettings.theme,`
);

content = content.replace(
  /soundVolume: 80,/,
  `soundVolume: initialDesktopSettings.soundVolume,`
);

content = content.replace(
  /bluetoothOn: initialDesktopSettings\.bluetoothOn,/,
  `bluetoothOn: initialDesktopSettings.bluetoothOn,\n  focusModeOn: initialDesktopSettings.focusModeOn,\n  airdropOn: initialDesktopSettings.airdropOn,`
);

content = content.replace(
  /desktopWidgetsEnabled: initialDesktopSettings\.desktopWidgetsEnabled,/,
  `desktopWidgetsEnabled: initialDesktopSettings.desktopWidgetsEnabled,\n  showDesktopIcons: initialDesktopSettings.showDesktopIcons,\n  autoArrangeIcons: initialDesktopSettings.autoArrangeIcons,\n  dockSize: initialDesktopSettings.dockSize,\n  dockMagnification: initialDesktopSettings.dockMagnification,\n  dockAutoHide: initialDesktopSettings.dockAutoHide,\n  dockShowRunning: initialDesktopSettings.dockShowRunning,\n  startupSoundEnabled: initialDesktopSettings.startupSoundEnabled,\n  notificationSoundEnabled: initialDesktopSettings.notificationSoundEnabled,\n  portfolioSettings: initialDesktopSettings.portfolioSettings,\n  performanceMode: initialDesktopSettings.performanceMode,`
);

// 4. Update setters block
// Remove old setters first
const oldSettersRegex = /setTheme: \(theme\) => set\(\{ theme \}\),[\s\S]*?setDesktopWidgetsEnabled: \(desktopWidgetsEnabled\) => set\(\(state\) => \{[\s\S]*?return \{ desktopWidgetsEnabled \};\n  \}\),/;

const newSetters = `setTheme: (theme) => { persistDesktopSettings({ theme }); set({ theme }); },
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
  setPerformanceMode: (performanceMode) => { persistDesktopSettings({ performanceMode }); set({ performanceMode }); },`;

content = content.replace(oldSettersRegex, newSetters);

// 5. Update spotlight logic to close control center
content = content.replace(
  /setSpotlightOpen: \(spotlightOpen\) => set\(\{ spotlightOpen, commandPaletteOpen: false \}\),/,
  `setSpotlightOpen: (spotlightOpen) => set({ spotlightOpen, commandPaletteOpen: false, controlCenterOpen: false }),`
);

fs.writeFileSync(file, content, 'utf-8');
console.log("Store updated successfully.");
