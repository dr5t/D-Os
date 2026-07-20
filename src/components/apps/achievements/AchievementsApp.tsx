import React, { useState } from 'react';
import { useWorkspaceStore } from "@/stores/workspace-store";
import { X, Minus, Maximize2, Award, Trophy, Star } from "lucide-react";
import { AMBASSADOR_ROLES } from "@/data/portfolio-data";

export const AchievementsApp = () => {
  const { closeApp, minimizeApp, maximizeApp } = useWorkspaceStore();
  const [flippedIndex, setFlippedIndex] = useState<number | null>(null);

  return (
    <div className="flex h-full w-full flex-col bg-[#111111] text-white font-sans overflow-hidden select-none relative">
      {/* Background elements */}
      <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-b from-blue-900/20 to-transparent pointer-events-none" />
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-purple-900/10 rounded-full blur-[100px] pointer-events-none" />
      
      {/* Title Bar */}
      <div className="flex h-12 items-center justify-between bg-black/40 backdrop-blur-xl px-4 shrink-0 cursor-default border-b border-white/10 z-10">
        <div className="flex items-center gap-[8px] group/tl shrink-0 w-[60px]">
          <button onClick={(e) => { e.stopPropagation(); closeApp("achievements"); }} className="w-3 h-3 rounded-full bg-[#ff5f57] border border-[#e0443e]/60 flex items-center justify-center shadow-sm">
            <X className="w-[6px] h-[6px] opacity-0 group-hover/tl:opacity-100 text-[#4d0000]" />
          </button>
          <button onClick={(e) => { e.stopPropagation(); minimizeApp("achievements"); }} className="w-3 h-3 rounded-full bg-[#febc2e] border border-[#dea123]/60 flex items-center justify-center shadow-sm">
            <Minus className="w-[6px] h-[6px] opacity-0 group-hover/tl:opacity-100 text-[#5a3d00]" />
          </button>
          <button onClick={(e) => { e.stopPropagation(); maximizeApp("achievements"); }} className="w-3 h-3 rounded-full bg-[#28c840] border border-[#1aab29]/60 flex items-center justify-center shadow-sm">
            <Maximize2 className="w-[6px] h-[6px] opacity-0 group-hover/tl:opacity-100 text-[#0a4d00]" />
          </button>
        </div>
        
        <div className="flex-1 text-center font-medium text-[13px] text-white/80">
          Achievements & Awards
        </div>
        <div className="w-[60px]" />
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto p-8 custom-scrollbar z-10 relative">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col items-center text-center mb-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center text-white mb-6 shadow-[0_0_40px_rgba(250,204,21,0.3)]">
              <Trophy size={32} />
            </div>
            <h1 className="text-4xl font-bold mb-4 tracking-tight">Hall of Fame</h1>
            <p className="text-lg text-neutral-400 max-w-2xl">
              Recognitions, leadership roles, and milestones achieved along my journey.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {AMBASSADOR_ROLES.map((role, idx) => (
              <div 
                key={idx}
                className="relative h-80 w-full perspective-1000"
                onMouseEnter={() => setFlippedIndex(idx)}
                onMouseLeave={() => setFlippedIndex(null)}
              >
                <div 
                  className={`w-full h-full transition-transform duration-500 transform-style-preserve-3d cursor-pointer ${
                    flippedIndex === idx ? 'rotate-y-180' : ''
                  }`}
                >
                  {/* Front of Card */}
                  <div className="absolute w-full h-full backface-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-6 flex flex-col items-center justify-center text-center group overflow-hidden shadow-xl">
                    <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    
                    <div className="w-24 h-24 mb-6 rounded-full bg-black/50 p-4 border border-white/10 flex items-center justify-center relative shadow-inner">
                      <div className="absolute inset-0 bg-blue-500/20 rounded-full blur-xl" />
                      <Award size={48} className="text-yellow-400 relative z-10 drop-shadow-md" />
                    </div>
                    
                    <h3 className="text-xl font-bold mb-2">{role.title}</h3>
                    <p className="text-sm text-neutral-400 font-medium">{role.company}</p>
                    
                    <div className="absolute bottom-6 flex items-center gap-2 text-xs text-blue-400 opacity-0 group-hover:opacity-100 transition-all transform translate-y-4 group-hover:translate-y-0">
                      <Star size={12} />
                      Hover for details
                    </div>
                  </div>

                  {/* Back of Card */}
                  <div className="absolute w-full h-full backface-hidden rotate-y-180 rounded-2xl border border-white/20 bg-[#1a1a1a] p-6 flex flex-col shadow-2xl">
                    <div className="flex items-center gap-3 mb-4 border-b border-white/10 pb-4">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white shrink-0">
                        <Award size={20} />
                      </div>
                      <div>
                        <h4 className="font-bold text-sm leading-tight">{role.title}</h4>
                        <span className="text-xs text-neutral-400">{role.date}</span>
                      </div>
                    </div>
                    
                    <div className="flex-1 overflow-y-auto custom-scrollbar pr-2">
                      <ul className="list-disc pl-4 space-y-3 text-sm text-neutral-300">
                        <li className="leading-relaxed marker:text-blue-500">{role.description}</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
