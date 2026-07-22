with open("src/stores/workspace-store.ts", "r") as f:
    content = f.read()

impl = """  focusApp: (id) => {
    const { windows } = get();
    const target = windows.find((w) => w.id === id);
    if (!target) return;
    
    const maxZIndex = windows.length > 0 ? Math.max(...windows.map((w) => w.zIndex)) : 0;
    
    if (target.zIndex !== maxZIndex) {
      set((state) => ({
        windows: state.windows.map((w) => {
          if (w.id === id) return { ...w, zIndex: maxZIndex + 1 };
          return w;
        }),
        focusedWindowId: id,
      }));
    } else {
      set({ focusedWindowId: id });
    }
  },"""

new_impl = impl + """
  cycleFocus: () => {
    const { openApps, windows } = get();
    if (openApps.length < 2) return;
    
    const openWindows = windows.filter(w => w.isOpen && !w.isMinimized).sort((a, b) => b.zIndex - a.zIndex);
    if (openWindows.length < 2) return;
    
    const nextWindowId = openWindows[1].id;
    get().focusApp(nextWindowId);
  },"""

content = content.replace(impl, new_impl)

with open("src/stores/workspace-store.ts", "w") as f:
    f.write(content)

