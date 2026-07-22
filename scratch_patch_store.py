import re

with open('src/stores/workspace-store.ts', 'r') as f:
    content = f.read()

# Add import at the top
content = content.replace(
    'import { create } from "zustand";',
    'import { create } from "zustand";\nimport { playSound } from "@/utils/audio";'
)

# In openApp
old_open_app = """  openApp: (id) => set((state) => {
    if (!state.openApps.includes(id)) {
      return {
        openApps: [...state.openApps, id],
        focusedWindowId: id,
        dockBounceApp: id,
        windows: [...state.windows, { id, isMaximized: false }]
      };
    }
    return { focusedWindowId: id };
  }),"""

new_open_app = """  openApp: (id) => set((state) => {
    if (!state.openApps.includes(id)) {
      playSound("open");
      return {
        openApps: [...state.openApps, id],
        focusedWindowId: id,
        dockBounceApp: id,
        windows: [...state.windows, { id, isMaximized: false }]
      };
    }
    return { focusedWindowId: id };
  }),"""

content = content.replace(old_open_app, new_open_app)

# In closeApp
old_close_app = """  closeApp: (id) => set((state) => {
    const newApps = state.openApps.filter((appId) => appId !== id);
    const newWindows = state.windows.filter((w) => w.id !== id);
    return {
      openApps: newApps,
      windows: newWindows,
      focusedWindowId: state.focusedWindowId === id ? (newApps[newApps.length - 1] || null) : state.focusedWindowId
    };
  }),"""

new_close_app = """  closeApp: (id) => set((state) => {
    playSound("close");
    const newApps = state.openApps.filter((appId) => appId !== id);
    const newWindows = state.windows.filter((w) => w.id !== id);
    return {
      openApps: newApps,
      windows: newWindows,
      focusedWindowId: state.focusedWindowId === id ? (newApps[newApps.length - 1] || null) : state.focusedWindowId
    };
  }),"""

content = content.replace(old_close_app, new_close_app)

with open('src/stores/workspace-store.ts', 'w') as f:
    f.write(content)

