import re

with open('src/components/apps/finder/FinderApp.tsx', 'r') as f:
    content = f.read()

old_kbd = """      // Cmd + O to open file
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "o" && selectedFileIds.length > 0 && !quickLookOpen && !editingFileId) {
        e.preventDefault();
        selectedFileIds.forEach(id => {
          const file = files.find(f => f.id === id);
          if (file) handleFileClick(file);
        });
      }"""

new_kbd = """      // Cmd + O to open file
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "o" && selectedFileIds.length > 0 && !quickLookOpen && !editingFileId) {
        e.preventDefault();
        selectedFileIds.forEach(id => {
          const file = files.find(f => f.id === id);
          if (file) handleDoubleClick(file);
        });
      }"""

content = content.replace(old_kbd, new_kbd)

with open('src/components/apps/finder/FinderApp.tsx', 'w') as f:
    f.write(content)

