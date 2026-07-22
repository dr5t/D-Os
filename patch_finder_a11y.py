import re

with open('src/components/apps/finder/FinderApp.tsx', 'r') as f:
    content = f.read()

old_grid_item = """                        <div
                          key={file.id}
                          onClick={(e) => handleFileClick(e, file)}
                          onDoubleClick={() => handleDoubleClick(file)}
                          className="flex flex-col items-center gap-2 cursor-default select-none w-[110px] file-item"
                          data-id={file.id}
                        >"""

new_grid_item = """                        <div
                          key={file.id}
                          role="button"
                          tabIndex={0}
                          aria-label={file.name}
                          onClick={(e) => handleFileClick(e, file)}
                          onDoubleClick={() => handleDoubleClick(file)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              handleDoubleClick(file);
                            }
                          }}
                          className="flex flex-col items-center gap-2 cursor-default select-none w-[110px] file-item focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-xl"
                          data-id={file.id}
                        >"""

content = content.replace(old_grid_item, new_grid_item)

old_list_item = """                        <div
                          key={file.id}
                          onClick={(e) => handleFileClick(e, file)}
                          onDoubleClick={() => handleDoubleClick(file)}
                          className={`flex items-center px-5 py-[3px] cursor-default select-none transition-colors ${
                            sel
                              ? "bg-[#007AFF] text-white"
                              : i % 2 === 0
                                ? "bg-white dark:bg-[#1e1e1e] hover:bg-neutral-100 dark:hover:bg-white/[0.04]"
                                : "bg-neutral-50/50 dark:bg-white/[0.015] hover:bg-neutral-100 dark:hover:bg-white/[0.04]"
                          }`}
                        >"""

new_list_item = """                        <div
                          key={file.id}
                          role="button"
                          tabIndex={0}
                          aria-label={file.name}
                          onClick={(e) => handleFileClick(e, file)}
                          onDoubleClick={() => handleDoubleClick(file)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              handleDoubleClick(file);
                            }
                          }}
                          className={`flex items-center px-5 py-[3px] cursor-default select-none transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500 ${
                            sel
                              ? "bg-[#007AFF] text-white"
                              : i % 2 === 0
                                ? "bg-white dark:bg-[#1e1e1e] hover:bg-neutral-100 dark:hover:bg-white/[0.04]"
                                : "bg-neutral-50/50 dark:bg-white/[0.015] hover:bg-neutral-100 dark:hover:bg-white/[0.04]"
                          }`}
                        >"""
content = content.replace(old_list_item, new_list_item)

old_col_item = """                          <div
                            key={file.id}
                            onClick={(e) => handleFileClick(e, file)}
                            onDoubleClick={() => handleDoubleClick(file)}
                            className={`flex items-center justify-between px-3 py-[5px] cursor-default select-none text-[12px] transition-colors ${
                              sel ? "bg-[#007AFF] text-white" : "hover:bg-neutral-100 dark:hover:bg-white/[0.04]"
                            }`}
                          >"""

new_col_item = """                          <div
                            key={file.id}
                            role="button"
                            tabIndex={0}
                            aria-label={file.name}
                            onClick={(e) => handleFileClick(e, file)}
                            onDoubleClick={() => handleDoubleClick(file)}
                            onKeyDown={(e) => {
                              if (e.key === "Enter" || e.key === " ") {
                                e.preventDefault();
                                handleDoubleClick(file);
                              }
                            }}
                            className={`flex items-center justify-between px-3 py-[5px] cursor-default select-none text-[12px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500 rounded-sm ${
                              sel ? "bg-[#007AFF] text-white" : "hover:bg-neutral-100 dark:hover:bg-white/[0.04]"
                            }`}
                          >"""
content = content.replace(old_col_item, new_col_item)

with open('src/components/apps/finder/FinderApp.tsx', 'w') as f:
    f.write(content)

