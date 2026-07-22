import re

with open('src/components/desktop/DesktopIcons.tsx', 'r') as f:
    content = f.read()

# Add tabIndex, role="button", aria-label, and focus rings, plus onKeyDown for Enter
old_div = """      <div 
        key={app.id} 
        className={`flex flex-col items-center gap-1 w-[88px] p-2 rounded-[10px] cursor-pointer transition-all duration-150 relative ${
          isSelected 
            ? "bg-black/15 dark:bg-white/10" 
            : "hover:bg-black/5 dark:hover:bg-white/5"
        }`}
        onClick={(e) => {
          e.stopPropagation();
          setDesktopSelection(app.id);
        }}
        onDoubleClick={(e) => {
          e.stopPropagation();
          setDesktopSelection(app.id);
          openApp(app.id);
        }}
      >"""

new_div = """      <div 
        key={app.id} 
        role="button"
        tabIndex={0}
        aria-label={app.title}
        className={`flex flex-col items-center gap-1 w-[88px] p-2 rounded-[10px] cursor-pointer transition-all duration-150 relative focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 ${
          isSelected 
            ? "bg-black/15 dark:bg-white/10" 
            : "hover:bg-black/5 dark:hover:bg-white/5"
        }`}
        onClick={(e) => {
          e.stopPropagation();
          setDesktopSelection(app.id);
        }}
        onDoubleClick={(e) => {
          e.stopPropagation();
          setDesktopSelection(app.id);
          openApp(app.id);
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setDesktopSelection(app.id);
            openApp(app.id);
          }
        }}
      >"""

content = content.replace(old_div, new_div)

with open('src/components/desktop/DesktopIcons.tsx', 'w') as f:
    f.write(content)

