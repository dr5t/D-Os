import re

with open('src/components/desktop/Desktop.tsx', 'r') as f:
    content = f.read()

# 1. Update destructured store variables
old_store = """    focusedWindowId, closeApp, minimizeApp, performanceMode
  } = useWorkspaceStore();"""
new_store = """    focusedWindowId, closeApp, minimizeApp, performanceMode, cycleFocus, addNotification
  } = useWorkspaceStore();"""
content = content.replace(old_store, new_store)

# 2. Update dependencies in useEffect
old_deps = "}, [spotlightOpen, commandPaletteOpen, missionControlOpen, focusedWindowId, openApp, closeApp, minimizeApp, setSpotlightOpen, setCommandPaletteOpen, setMissionControlOpen, toggleFullscreen]);"
new_deps = "}, [spotlightOpen, commandPaletteOpen, missionControlOpen, focusedWindowId, openApp, closeApp, minimizeApp, setSpotlightOpen, setCommandPaletteOpen, setMissionControlOpen, toggleFullscreen, cycleFocus, addNotification]);"
content = content.replace(old_deps, new_deps)

# 3. Modify keyboard shortcuts inside the handleKeyDown function
old_kbd = """      // Open Finder (Desktop): Cmd + Shift + D
      if (isCmdOrCtrl && e.shiftKey && e.key.toLowerCase() === "d") {
        e.preventDefault();
        openApp("finder");
      }
      
      // Open Finder (Recents): Cmd + Shift + R
      if (isCmdOrCtrl && e.shiftKey && e.key.toLowerCase() === "r") {
        e.preventDefault();
        openApp("finder");
      }

      // Close Window: Cmd + W
      if (isCmdOrCtrl && e.key.toLowerCase() === "w") {
        if (focusedWindowId) {
          e.preventDefault();
          closeApp(focusedWindowId);
        }
      }

      // Minimize Window: Cmd + M
      if (isCmdOrCtrl && e.key.toLowerCase() === "m") {
        if (focusedWindowId) {
          e.preventDefault();
          minimizeApp(focusedWindowId);
        }
      }"""

new_kbd = """      // Developer Mode: Cmd + Shift + D
      if (isCmdOrCtrl && e.shiftKey && e.key.toLowerCase() === "d") {
        e.preventDefault();
        addNotification("Developer Mode Activated", "You triggered the developer mode shortcut.");
      }
      
      // Recruiter Mode: Cmd + Shift + R
      if (isCmdOrCtrl && e.shiftKey && e.key.toLowerCase() === "r") {
        e.preventDefault();
        addNotification("Recruiter Mode Activated", "You triggered the recruiter mode shortcut.");
      }

      // Close Window: Cmd + W
      if (isCmdOrCtrl && !e.shiftKey && e.key.toLowerCase() === "w") {
        if (focusedWindowId) {
          e.preventDefault();
          closeApp(focusedWindowId);
        }
      }

      // Quit App: Cmd + Q
      if (isCmdOrCtrl && !e.shiftKey && e.key.toLowerCase() === "q") {
        if (focusedWindowId) {
          e.preventDefault();
          closeApp(focusedWindowId); // Quit essentially closes it for now
        }
      }

      // Minimize Window: Cmd + M
      if (isCmdOrCtrl && !e.shiftKey && e.key.toLowerCase() === "m") {
        if (focusedWindowId) {
          e.preventDefault();
          minimizeApp(focusedWindowId);
        }
      }
      
      // Cycle Apps: Cmd + Tab
      if (isCmdOrCtrl && e.key === "Tab") {
        e.preventDefault();
        cycleFocus();
      }"""

content = content.replace(old_kbd, new_kbd)

with open('src/components/desktop/Desktop.tsx', 'w') as f:
    f.write(content)

