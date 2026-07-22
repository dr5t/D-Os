import re

with open('src/stores/workspace-store.ts', 'r') as f:
    content = f.read()

# Add to interface
old_interface = "  focusApp: (id: AppID) => void;"
new_interface = "  focusApp: (id: AppID) => void;\n  cycleFocus: () => void;"
content = content.replace(old_interface, new_interface)

# Add implementation after focusApp
old_focus_impl = """  focusApp: (id) => set((state) => {
    const window = state.windows.find((w) => w.id === id);
    if (!window || window.isMinimized) return {}; // Need to unminimize first if minimized
    
    // Check if it's already the top window
    if (state.focusedWindowId === id && window.zIndex === state.windows.length) {
      return {};
    }
    
    const maxZ = state.windows.length;
    const updatedWindows = state.windows.map((w) => {
      if (w.id === id) return { ...w, zIndex: maxZ };
      // Decrease zIndex of other windows that were above this one
      if (w.zIndex > window.zIndex) {
        return { ...w, zIndex: w.zIndex - 1 };
      }
      return w;
    });
    
    return {
      windows: updatedWindows,
      focusedWindowId: id
    };
  }),"""

new_focus_impl = old_focus_impl + """
  cycleFocus: () => set((state) => {
    if (state.openApps.length < 2) return {};
    
    // Sort currently open and unminimized windows by zIndex
    const openWindows = state.windows.filter(w => w.isOpen && !w.isMinimized).sort((a, b) => b.zIndex - a.zIndex);
    if (openWindows.length < 2) return {}; // Nothing to cycle
    
    // The current focused is at index 0 (highest zIndex). The one to focus next is at index 1.
    const nextWindowId = openWindows[1].id;
    
    // Just call focus logic on nextWindowId
    const maxZ = state.windows.length;
    const window = state.windows.find(w => w.id === nextWindowId)!;
    
    const updatedWindows = state.windows.map((w) => {
      if (w.id === nextWindowId) return { ...w, zIndex: maxZ };
      if (w.zIndex > window.zIndex) {
        return { ...w, zIndex: w.zIndex - 1 };
      }
      return w;
    });
    
    return {
      windows: updatedWindows,
      focusedWindowId: nextWindowId
    };
  }),"""

content = content.replace(old_focus_impl, new_focus_impl)

with open('src/stores/workspace-store.ts', 'w') as f:
    f.write(content)

