import re

with open('src/components/desktop/DockItem.tsx', 'r') as f:
    content = f.read()

old_btn = """    <button
      ref={buttonRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleClick}
      onContextMenu={(e) => {
        e.preventDefault();
        onContextMenu(e);
      }}
      className={`relative group flex flex-col items-center justify-end h-16 origin-bottom transition-all duration-[400ms] ease-[cubic-bezier(0.25,1,0.5,1)] ${
        isBouncing ? "animate-[dock-bounce_0.6s_cubic-bezier(0.28,0.84,0.42,1)_infinite]" : ""
      }`}"""

new_btn = """    <button
      ref={buttonRef}
      role="button"
      aria-label={`${app.title} app`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleClick}
      onContextMenu={(e) => {
        e.preventDefault();
        onContextMenu(e);
      }}
      className={`relative group flex flex-col items-center justify-end h-16 origin-bottom transition-all duration-[400ms] ease-[cubic-bezier(0.25,1,0.5,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50 rounded-[20px] ${
        isBouncing ? "animate-[dock-bounce_0.6s_cubic-bezier(0.28,0.84,0.42,1)_infinite]" : ""
      }`}"""

content = content.replace(old_btn, new_btn)

with open('src/components/desktop/DockItem.tsx', 'w') as f:
    f.write(content)

