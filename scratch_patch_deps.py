import re

with open('src/components/apps/finder/FinderApp.tsx', 'r') as f:
    content = f.read()

old_deps = "}, [selectedFile, selectedFileIds, quickLookOpen, editingFileId, files, focusedWindowId]);"
new_deps = "}, [selectedFile, selectedFileIds, quickLookOpen, editingFileId, files, focusedWindowId, handleDoubleClick]);"

content = content.replace(old_deps, new_deps)

with open('src/components/apps/finder/FinderApp.tsx', 'w') as f:
    f.write(content)

