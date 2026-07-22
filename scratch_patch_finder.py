import re

with open('src/components/apps/finder/FinderApp.tsx', 'r') as f:
    content = f.read()

# Add focusedWindowId to destructure if not present
if "focusedWindowId" not in content[:1000]:
    old_store = "  const { volume, openApp } = useWorkspaceStore();"
    new_store = "  const { volume, openApp, focusedWindowId } = useWorkspaceStore();"
    content = content.replace(old_store, new_store)

old_kbd = """  /* ─── Keyboard shortcuts ────────────────────────────────── */

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const tag = document.activeElement?.tagName;
      
      // If typing in the rename input, handle Enter and Escape explicitly there (or here if we prefer)
      // Actually we will handle it in the input's onKeyDown to avoid conflict, but we still handle start rename here
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      
      if (e.code === "Space" && selectedFile && !editingFileId) { e.preventDefault(); setQuickLookOpen((v) => !v); }
      if (e.code === "Escape" && quickLookOpen) { setQuickLookOpen(false); }
      if (e.code === "Escape" && editingFileId) { setEditingFileId(null); }
      if (e.code === "Enter" && selectedFileIds.length === 1 && !quickLookOpen) {
        e.preventDefault();
        setEditingFileId(selectedFileIds[0]);
        const file = files.find(f => f.id === selectedFileIds[0]);
        if (file) setEditingValue(file.name);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [selectedFile, selectedFileIds, quickLookOpen, editingFileId, files]);"""

new_kbd = """  /* ─── Keyboard shortcuts ────────────────────────────────── */

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      // Only process shortcuts if Finder is the focused window
      if (focusedWindowId !== "finder") return;
      
      const tag = document.activeElement?.tagName;
      
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      
      if (e.code === "Space" && selectedFile && !editingFileId) { 
        e.preventDefault(); 
        setQuickLookOpen((v) => !v); 
      }
      if (e.code === "Escape" && quickLookOpen) { 
        setQuickLookOpen(false); 
      }
      if (e.code === "Escape" && editingFileId) { 
        setEditingFileId(null); 
      }
      if (e.code === "Enter" && selectedFileIds.length === 1 && !quickLookOpen) {
        e.preventDefault();
        setEditingFileId(selectedFileIds[0]);
        const file = files.find(f => f.id === selectedFileIds[0]);
        if (file) setEditingValue(file.name);
      }
      
      // Cmd + O to open file
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "o" && selectedFileIds.length > 0 && !quickLookOpen && !editingFileId) {
        e.preventDefault();
        selectedFileIds.forEach(id => {
          const file = files.find(f => f.id === id);
          if (file) handleFileClick(file);
        });
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [selectedFile, selectedFileIds, quickLookOpen, editingFileId, files, focusedWindowId]);"""

content = content.replace(old_kbd, new_kbd)

with open('src/components/apps/finder/FinderApp.tsx', 'w') as f:
    f.write(content)

