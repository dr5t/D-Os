import re

with open('src/app/page.tsx', 'r') as f:
    content = f.read()

if "import { MotionConfig } from \"framer-motion\";" not in content:
    content = content.replace(
        "import { BootManager } from \"@/components/boot/BootManager\";",
        "import { BootManager } from \"@/components/boot/BootManager\";\nimport { MotionConfig } from \"framer-motion\";"
    )

old_return = """  return (
    <main className="w-full h-screen overflow-hidden bg-black select-none">
      <BootManager />
    </main>
  );"""

new_return = """  return (
    <main className="w-full h-screen overflow-hidden bg-black select-none">
      <MotionConfig reducedMotion="user">
        <BootManager />
      </MotionConfig>
    </main>
  );"""

content = content.replace(old_return, new_return)

with open('src/app/page.tsx', 'w') as f:
    f.write(content)

