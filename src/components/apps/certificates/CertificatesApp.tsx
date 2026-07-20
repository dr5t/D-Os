import React, { useState } from 'react';
import { useWorkspaceStore } from "@/stores/workspace-store";
import { X, Minus, Maximize2, CheckCircle2, ShieldCheck, Download, ExternalLink, ChevronLeft, ChevronRight } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio-data";
import { motion, AnimatePresence } from "framer-motion";

export const CertificatesApp = () => {
  const { closeApp, minimizeApp, maximizeApp } = useWorkspaceStore();
  const [activeCertIdx, setActiveCertIdx] = useState<number | null>(null);

  const certs = PERSONAL_INFO.education.certifications;

  const getCertColor = (name: string) => {
    if (name.includes("AWS")) return "from-[#FF9900] to-[#FF7700]";
    if (name.includes("Google") || name.includes("Gemini")) return "from-[#4285F4] to-[#0F9D58]";
    if (name.includes("CodeAlpha")) return "from-purple-500 to-indigo-600";
    return "from-blue-500 to-cyan-600";
  };

  const getCertIconColor = (name: string) => {
    if (name.includes("AWS")) return "text-[#FF9900]";
    if (name.includes("Google") || name.includes("Gemini")) return "text-[#4285F4]";
    if (name.includes("CodeAlpha")) return "text-purple-500";
    return "text-blue-500";
  };

  const handleDownload = (e: React.MouseEvent, cert: string) => {
    e.stopPropagation();
    // Simulate download
    const link = document.createElement("a");
    link.href = "#";
    link.download = `${cert.replace(/[^a-zA-Z0-9 ]/g, "")}.pdf`.replace(/\s+/g, "_");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeCertIdx !== null && activeCertIdx < certs.length - 1) {
      setActiveCertIdx(activeCertIdx + 1);
    }
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeCertIdx !== null && activeCertIdx > 0) {
      setActiveCertIdx(activeCertIdx - 1);
    }
  };

  return (
    <div className="flex h-full w-full flex-col bg-[#f0f0f0] dark:bg-[#111111] text-[#333333] dark:text-[#cccccc] font-sans overflow-hidden select-none relative">
      {/* Title Bar */}
      <div className="flex h-12 items-center justify-between bg-white/50 dark:bg-black/50 backdrop-blur-xl px-4 shrink-0 cursor-default border-b border-black/10 dark:border-white/10 z-10 relative">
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

      {/* Main Content Gallery */}
      <div className="flex-1 overflow-y-auto p-8 custom-scrollbar relative z-0">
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
            {certs.map((cert, idx) => {
              const colorClass = getCertColor(cert);
              const iconColor = getCertIconColor(cert);
              
              return (
                <div 
                  key={idx}
                  onClick={() => setActiveCertIdx(idx)}
                  className="bg-white dark:bg-[#1e1e1e] rounded-2xl p-6 border border-neutral-200 dark:border-neutral-800 shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col items-center text-center hover:-translate-y-1 cursor-pointer"
                >
                  <div className={`w-20 h-20 rounded-full bg-gradient-to-br ${colorClass} p-[3px] mb-6 shadow-md group-hover:scale-110 transition-transform duration-300`}>
                    <div className="w-full h-full bg-white dark:bg-[#1a1a1a] rounded-full flex items-center justify-center relative overflow-hidden">
                      <div className={`absolute inset-0 bg-gradient-to-br ${colorClass} opacity-10`} />
                      <CheckCircle2 size={32} className={`relative z-10 ${iconColor}`} />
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

      {/* Lightbox Overlay */}
      <AnimatePresence>
        {activeCertIdx !== null && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 z-50 bg-black/60 backdrop-blur-md flex flex-col"
            onClick={() => setActiveCertIdx(null)}
          >
            {/* Lightbox Toolbar */}
            <div className="flex h-14 items-center justify-between px-6 bg-black/40 text-white shrink-0" onClick={e => e.stopPropagation()}>
              <div className="flex items-center space-x-4">
                <button 
                  onClick={() => setActiveCertIdx(null)}
                  className="px-3 py-1.5 bg-white/10 hover:bg-white/20 rounded-md text-sm font-medium transition-colors"
                >
                  Done
                </button>
                <div className="text-sm font-medium max-w-md truncate">
                  {certs[activeCertIdx]}
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <button 
                  onClick={(e) => handleDownload(e, certs[activeCertIdx])}
                  className="p-2 hover:bg-white/10 rounded-full transition-colors flex items-center gap-2 text-sm"
                  title="Download"
                >
                  <Download size={16} />
                  <span className="hidden sm:inline">Download</span>
                </button>
                <button 
                  onClick={(e) => { e.stopPropagation(); window.open('#', '_blank'); }}
                  className="p-2 hover:bg-white/10 rounded-full transition-colors flex items-center gap-2 text-sm"
                  title="Verify Certificate"
                >
                  <ExternalLink size={16} />
                  <span className="hidden sm:inline">Verify</span>
                </button>
                <button 
                  onClick={(e) => { e.stopPropagation(); maximizeApp("certificates"); }}
                  className="p-2 hover:bg-white/10 rounded-full transition-colors ml-2"
                  title="Fullscreen"
                >
                  <Maximize2 size={16} />
                </button>
              </div>
            </div>

            {/* Lightbox Content */}
            <div className="flex-1 flex items-center justify-center relative p-8">
              {/* Previous Button */}
              {activeCertIdx > 0 && (
                <button 
                  onClick={handlePrev}
                  className="absolute left-6 p-3 rounded-full bg-black/40 text-white hover:bg-black/60 transition-colors"
                >
                  <ChevronLeft size={24} />
                </button>
              )}

              {/* Certificate Display */}
              <div 
                className="w-full max-w-3xl aspect-[1.414/1] bg-white rounded-lg shadow-2xl overflow-hidden flex flex-col items-center justify-center p-12 text-center"
                onClick={e => e.stopPropagation()}
              >
                <div className="flex-1 flex flex-col items-center justify-center space-y-6">
                  <div className={`w-32 h-32 rounded-full bg-gradient-to-br ${getCertColor(certs[activeCertIdx])} p-1 shadow-lg`}>
                    <div className="w-full h-full bg-white rounded-full flex items-center justify-center">
                      <CheckCircle2 size={48} className={getCertIconColor(certs[activeCertIdx])} />
                    </div>
                  </div>
                  
                  <div>
                    <div className="text-neutral-400 font-semibold tracking-widest uppercase text-sm mb-2">Certificate of Completion</div>
                    <h2 className="text-3xl md:text-4xl font-bold text-neutral-800">{certs[activeCertIdx]}</h2>
                  </div>
                  
                  <div className="w-16 h-1 bg-neutral-200 rounded-full my-4" />
                  
                  <p className="text-neutral-500 max-w-md">
                    This certifies that Shaurya Tiwari has successfully completed all requirements for this professional credential.
                  </p>
                </div>
                
                <div className="w-full mt-auto pt-8 flex justify-between items-end border-t border-neutral-100">
                  <div className="text-left">
                    <div className="text-xs text-neutral-400 font-medium uppercase tracking-wider mb-1">Issued By</div>
                    <div className="font-semibold text-neutral-700">
                      {certs[activeCertIdx].includes("AWS") ? "Amazon Web Services" : 
                       certs[activeCertIdx].includes("Google") ? "Google" : 
                       "Certifying Authority"}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 bg-green-50 text-green-600 px-3 py-1.5 rounded-full text-sm font-semibold">
                    <ShieldCheck size={16} />
                    Verified Credential
                  </div>
                </div>
              </div>

              {/* Next Button */}
              {activeCertIdx < certs.length - 1 && (
                <button 
                  onClick={handleNext}
                  className="absolute right-6 p-3 rounded-full bg-black/40 text-white hover:bg-black/60 transition-colors"
                >
                  <ChevronRight size={24} />
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
