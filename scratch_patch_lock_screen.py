import re

with open('src/components/lock/LockScreen.tsx', 'r') as f:
    content = f.read()

# Add import
content = content.replace(
    'import { Battery, Moon, Power, RotateCcw, Volume2, Wifi, ArrowRight } from "lucide-react";',
    'import { Battery, Moon, Power, RotateCcw, Volume2, Wifi, ArrowRight } from "lucide-react";\nimport { playSound } from "@/utils/audio";'
)

# Inside handleLoginAction, play login sound on successful unlock
old_login = """      setUnlocked(true);
      setTimeout(() => {
        setPhase("desktop");
      }, 550); // wait for fade out
    }, 1200);"""

new_login = """      setUnlocked(true);
      playSound("login");
      setTimeout(() => {
        setPhase("desktop");
      }, 550); // wait for fade out
    }, 1200);"""

content = content.replace(old_login, new_login)

with open('src/components/lock/LockScreen.tsx', 'w') as f:
    f.write(content)

