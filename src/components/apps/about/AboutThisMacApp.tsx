import React from "react";
import Image from "next/image";
import { useWorkspaceStore } from "@/stores/workspace-store";
import { PERSONAL_INFO } from "@/data/portfolio-data";

export const AboutThisMacApp: React.FC = () => {
  const { openApp } = useWorkspaceStore();
  
  return (
    <div className="flex flex-col h-full bg-white/70 dark:bg-black/60 backdrop-blur-2xl text-black dark:text-white select-none">
      <div className="flex flex-col items-center justify-center p-8 pt-10 flex-1">
        {/* Mac Icon */}
        <div className="w-32 h-32 mb-6">
          <Image 
            src="/icon.png"
            alt="MacBook Pro"
            width={128}
            height={128}
            className="w-full h-full object-contain drop-shadow-xl"
            priority
          />
        </div>
        
        <h1 className="text-3xl font-medium tracking-tight mb-1">MacBook Pro</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">14-inch, 2024</p>
        
        <div className="w-full max-w-xs space-y-2 mb-8 text-sm">
          <div className="flex">
            <span className="w-24 text-right pr-2 text-gray-500 dark:text-gray-400 font-semibold">Chip</span>
            <span className="flex-1 font-medium">{PERSONAL_INFO.name} M3 Max</span>
          </div>
          <div className="flex">
            <span className="w-24 text-right pr-2 text-gray-500 dark:text-gray-400 font-semibold">Memory</span>
            <span className="flex-1 font-medium">36 GB</span>
          </div>
          <div className="flex">
            <span className="w-24 text-right pr-2 text-gray-500 dark:text-gray-400 font-semibold">Startup Disk</span>
            <span className="flex-1 font-medium">Portfolio OS</span>
          </div>
          <div className="flex">
            <span className="w-24 text-right pr-2 text-gray-500 dark:text-gray-400 font-semibold">Serial Number</span>
            <span className="flex-1 font-medium">ST2024PORTFOLIO</span>
          </div>
          <div className="flex">
            <span className="w-24 text-right pr-2 text-gray-500 dark:text-gray-400 font-semibold">macOS</span>
            <span className="flex-1 font-medium">Sonoma 14.5</span>
          </div>
        </div>
        
        <div className="flex space-x-3 w-full justify-center">
          <button 
            className="px-4 py-1 bg-gray-200/50 dark:bg-gray-700/50 hover:bg-gray-300/50 dark:hover:bg-gray-600/50 rounded-md text-xs font-medium transition-colors"
            onClick={() => openApp("settings")}
          >
            More Info...
          </button>
          <button 
            className="px-4 py-1 bg-gray-200/50 dark:bg-gray-700/50 hover:bg-gray-300/50 dark:hover:bg-gray-600/50 rounded-md text-xs font-medium transition-colors"
            onClick={() => window.open(PERSONAL_INFO.socials.github, "_blank")}
          >
            Source Code
          </button>
        </div>
      </div>
      
      {/* Footer */}
      <div className="w-full py-3 px-6 text-xs text-center text-gray-400 dark:text-gray-500 border-t border-black/5 dark:border-white/5">
        ™ and © 1983–2024 Apple Inc. All Rights Reserved.<br />
        <span className="italic text-[10px]">Built by {PERSONAL_INFO.name} for demonstration purposes.</span>
      </div>
    </div>
  );
};
