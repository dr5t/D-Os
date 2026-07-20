import React from 'react';
import { useWorkspaceStore } from "@/stores/workspace-store";
import { X, Minus, Maximize2, CheckCircle2, ShieldCheck } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio-data";

export const CertificatesApp = () => {
  const { closeApp, minimizeApp, maximizeApp } = useWorkspaceStore();

  return (
    <div className="flex h-full w-full flex-col bg-[#f0f0f0] dark:bg-[#111111] text-[#333333] dark:text-[#cccccc] font-sans overflow-hidden select-none">
      {/* Title Bar */}
      <div className="flex h-12 items-center justify-between bg-white/50 dark:bg-black/50 backdrop-blur-xl px-4 shrink-0 cursor-default border-b border-black/10 dark:border-white/10 z-10">
        <div className="flex items-center gap-[8px] group/tl shrink-0 w-[60px]">
          <button onClick={(e) => { e.stopPropagation(); closeApp("certificates"); }} className="w-3 h-3 rounded-full bg-[#ff5f57] border border-[#e0443e]/60 flex items-center justify-center shadow-sm">
            <X className="w-[6px] h-[6px] opacity-0 group-hover/tl:opacity-100 text-[#4d0000]" />
          </button>
          <button onClick={(e) => { e.stopPropagation(); minimizeApp("certificates"); }} className="w-3 h-3 rounded-full bg-[#febc2e] border border-[#dea123]/60 flex items-center justify-center shadow-sm">
            <Minus className="w-[6px] h-[6px] opacity-0 group-hover/tl:opacity-100 text-[#5a3d00]" />
          </button>
          <button onClick={(e) => { e.stopPropagation(); maximizeApp("certificates"); }} className="w-3 h-3 rounded-full bg-[#28c840] border border-[#1aab29]/60 flex items-center justify-center shadow-sm">
            <Maximize2 className="w-[6px] h-[6px] opacity-0 group-hover/tl:opacity-100 text-[#0a4d00]" />
          </button>
        </div>
        
        <div className="flex-1 text-center font-medium text-[13px] text-neutral-800 dark:text-neutral-200">
          Certificates
        </div>
        <div className="w-[60px]" />
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col items-center text-center mb-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center text-white mb-6 shadow-lg shadow-green-500/20">
              <ShieldCheck size={32} />
            </div>
            <h1 className="text-3xl font-bold mb-4 text-neutral-900 dark:text-white">Certifications</h1>
            <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl">
              Professional credentials verifying my expertise.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PERSONAL_INFO.education.certifications.map((cert, idx) => {
              const getCertColor = (name: string) => {
                if (name.includes("AWS")) return "from-[#FF9900] to-[#FF7700]";
                if (name.includes("Google") || name.includes("Gemini")) return "from-[#4285F4] to-[#0F9D58]";
                if (name.includes("CodeAlpha")) return "from-purple-500 to-indigo-600";
                return "from-blue-500 to-cyan-600";
              };
              
              const colorClass = getCertColor(cert);
              
              return (
                <div 
                  key={idx}
                  className="bg-white dark:bg-[#1e1e1e] rounded-2xl p-6 border border-neutral-200 dark:border-neutral-800 shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col items-center text-center hover:-translate-y-1"
                >
                  <div className={`w-20 h-20 rounded-full bg-gradient-to-br ${colorClass} p-[3px] mb-6 shadow-md group-hover:scale-110 transition-transform duration-300`}>
                    <div className="w-full h-full bg-white dark:bg-[#1a1a1a] rounded-full flex items-center justify-center relative overflow-hidden">
                      <div className={`absolute inset-0 bg-gradient-to-br ${colorClass} opacity-10`} />
                      <CheckCircle2 size={32} className={`relative z-10 ${cert.includes('AWS') ? 'text-[#FF9900]' : cert.includes('Google') ? 'text-[#4285F4]' : 'text-purple-500'}`} />
                    </div>
                  </div>
                  
                  <h3 className="text-lg font-bold text-neutral-900 dark:text-white mb-3 line-clamp-2">{cert}</h3>
                  
                  <div className="mt-auto pt-4 flex items-center justify-center gap-2 w-full border-t border-neutral-100 dark:border-neutral-800">
                    <ShieldCheck size={16} className="text-green-500" />
                    <span className="text-xs font-semibold uppercase tracking-wider text-green-600 dark:text-green-400">Verified</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
