with open("src/components/apps/finder/FinderApp.tsx", "r") as f:
    content = f.read()

old_str = "const { closeApp, minimizeApp, maximizeApp } = useWorkspaceStore();"
new_str = "const { closeApp, minimizeApp, maximizeApp, focusedWindowId } = useWorkspaceStore();"

if old_str in content:
    content = content.replace(old_str, new_str)
    with open("src/components/apps/finder/FinderApp.tsx", "w") as f:
        f.write(content)
    print("Fixed!")
else:
    print("Not found!")
