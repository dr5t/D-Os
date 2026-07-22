import re

with open('src/components/desktop/DockItem.tsx', 'r') as f:
    content = f.read()

# Add import
content = content.replace(
    'import { Trash2 } from "lucide-react";',
    'import { Trash2 } from "lucide-react";\nimport { playSound } from "@/utils/audio";'
)

# Update handleClick
old_handle = """  const handleClick = () => {
    openApp(id);
  };"""

new_handle = """  const handleClick = () => {
    if (id === "trash") {
      playSound("trash");
    } else {
      playSound("bloop");
    }
    openApp(id);
  };"""

content = content.replace(old_handle, new_handle)

# Also update the context menu "Open" button
old_open = """          <button
            onClick={() => {
              openApp(id);
              setShowMenu(false);
            }}"""

new_open = """          <button
            onClick={() => {
              if (id === "trash") playSound("trash"); else playSound("bloop");
              openApp(id);
              setShowMenu(false);
            }}"""

content = content.replace(old_open, new_open)

# And "Empty Trash" in context menu if it's there
# Let's see if there is an empty trash option...
# It's not fully visible in the snippet but I can assume if I find "Empty Trash".

with open('src/components/desktop/DockItem.tsx', 'w') as f:
    f.write(content)

