import re

with open('src/components/desktop/MenuBar.tsx', 'r') as f:
    content = f.read()

# Add focus styles to top-level menu bar buttons
content = content.replace(
    'className="hover:bg-white/12 p-1 rounded cursor-pointer transition-colors"',
    'className="hover:bg-white/12 p-1 rounded cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50"'
)

content = content.replace(
    'className={`hover:bg-white/12 p-1 rounded cursor-pointer transition-colors flex items-center gap-1 ${activeRightMenu === \'battery\' ? "bg-white/18" : ""}`}',
    'className={`hover:bg-white/12 p-1 rounded cursor-pointer transition-colors flex items-center gap-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50 ${activeRightMenu === \'battery\' ? "bg-white/18" : ""}`}'
)

content = content.replace(
    'className={`hover:bg-white/12 p-1 rounded cursor-pointer transition-colors relative ${',
    'className={`hover:bg-white/12 p-1 rounded cursor-pointer transition-colors relative focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50 ${'
)

content = content.replace(
    'className={`text-[11px] font-medium tracking-tight px-1.5 py-1 rounded select-none cursor-pointer text-white tabular-nums transition-colors ${activeRightMenu === \'clock\' ? "bg-white/18" : "hover:bg-white/12"}`}',
    'className={`text-[11px] font-medium tracking-tight px-1.5 py-1 rounded select-none cursor-pointer text-white tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50 ${activeRightMenu === \'clock\' ? "bg-white/18" : "hover:bg-white/12"}`}'
)

with open('src/components/desktop/MenuBar.tsx', 'w') as f:
    f.write(content)

