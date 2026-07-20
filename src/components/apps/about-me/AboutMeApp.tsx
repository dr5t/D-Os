import React, { useState, useMemo } from 'react';
import { useWorkspaceStore } from "@/stores/workspace-store";
import { X, Minus, Maximize2, FileText, ChevronDown, AlignLeft, Hash } from "lucide-react";
import { PERSONAL_INFO, SOCIALS } from "@/data/portfolio-data";
import ReactMarkdown from 'react-markdown';

export const AboutMeApp = () => {
  const { closeApp, minimizeApp, maximizeApp } = useWorkspaceStore();
  const [activeFile, setActiveFile] = useState("Who_I_Am.md");
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const markdownFiles = useMemo(() => {
    return {
      "Who_I_Am.md": `# ${PERSONAL_INFO.name}\n## ${PERSONAL_INFO.title}\n\n**Location:** ${PERSONAL_INFO.address}\n**Email:** [${SOCIALS.email}](mailto:${SOCIALS.email})\n\n---\n\n### Professional Summary\n${PERSONAL_INFO.about.intro}\n\nI am a software engineer passionate about creating beautiful, native-feeling experiences on the web.`,
      "Current_Focus.md": `# Current Focus\n\n${PERSONAL_INFO.about.goals}\n\nCurrently, I am focused on building complex, highly-interactive web applications that bridge the gap between desktop software and browser-based experiences.`,
      "Philosophy.md": `# Engineering Philosophy\n\n- **User-Centric Design:** Every interaction should feel intentional and native.\n- **Performance is a Feature:** Applications must be fast, responsive, and visually smooth.\n- **Attention to Detail:** The last 10% of polish takes 90% of the time, but it's what makes a product great.\n- **Continuous Learning:** Always pushing the boundaries of what the web platform can do.`,
      "Leadership.md": `# Leadership & Mentorship\n\nI believe in leading by example and elevating the team around me. \n\n- Mentoring junior developers in modern web practices.\n- Architecting scalable front-end solutions.\n- Fostering a culture of code quality and peer review.`,
      "Goals.md": `# Future Goals\n\n- Ship a 1.0 version of my personal OS portfolio.\n- Contribute to major open-source web frameworks.\n- Lead a front-end infrastructure team.\n- Build a highly successful SaaS product.`
    };
  }, []);

  return (
    <div className="flex h-full w-full flex-col bg-[#ffffff] dark:bg-[#1e1e1e] text-[#333] dark:text-[#ccc] font-sans overflow-hidden select-none border border-black/10 dark:border-white/10 rounded-lg shadow-xl">
      {/* Title Bar */}
      <div className="flex h-11 items-center justify-between bg-neutral-100 dark:bg-[#2d2d2d] px-3 shrink-0 cursor-default border-b border-neutral-200 dark:border-[#1e1e1e]">
        <div className="flex items-center gap-[8px] group/tl shrink-0 w-[60px]">
          <button onClick={(e) => { e.stopPropagation(); closeApp("about-me"); }} className="w-3 h-3 rounded-full bg-[#ff5f57] border border-[#e0443e]/60 flex items-center justify-center shadow-sm">
            <X className="w-[6px] h-[6px] opacity-0 group-hover/tl:opacity-100 text-[#4d0000]" />
          </button>
          <button onClick={(e) => { e.stopPropagation(); minimizeApp("about-me"); }} className="w-3 h-3 rounded-full bg-[#febc2e] border border-[#dea123]/60 flex items-center justify-center shadow-sm">
            <Minus className="w-[6px] h-[6px] opacity-0 group-hover/tl:opacity-100 text-[#5a3d00]" />
          </button>
          <button onClick={(e) => { e.stopPropagation(); maximizeApp("about-me"); }} className="w-3 h-3 rounded-full bg-[#28c840] border border-[#1aab29]/60 flex items-center justify-center shadow-sm">
            <Maximize2 className="w-[6px] h-[6px] opacity-0 group-hover/tl:opacity-100 text-[#0a4d00]" />
          </button>
        </div>
        
        <div className="flex-1 flex justify-center items-center gap-2 text-neutral-600 dark:text-neutral-400">
          <FileText size={14} />
          <span className="font-medium text-[12px]">{activeFile} — Markdown Viewer</span>
        </div>
        
        <div className="w-[60px] flex justify-end">
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-1 rounded hover:bg-neutral-200 dark:hover:bg-[#3c3c3c] text-neutral-500">
            <AlignLeft size={14} />
          </button>
        </div>
      </div>

      <div className="flex flex-1 min-w-0 overflow-hidden">
        {/* Sidebar */}
        {sidebarOpen && (
          <div className="w-[200px] bg-neutral-50 dark:bg-[#252526] flex flex-col shrink-0 border-r border-neutral-200 dark:border-[#1e1e1e]">
            <div className="py-2 px-3 flex items-center gap-1 text-[11px] font-bold text-neutral-500 uppercase tracking-widest mt-2">
              <ChevronDown size={12} />
              Documents
            </div>
            <div className="flex flex-col mt-1">
              {Object.keys(markdownFiles).map((file) => (
                <div 
                  key={file}
                  className={`flex items-center gap-2 px-6 py-1.5 cursor-pointer text-[13px] transition-colors ${activeFile === file ? 'bg-blue-500 text-white' : 'text-neutral-600 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-[#2a2d2e]'}`}
                  onClick={() => setActiveFile(file)}
                >
                  <Hash size={14} className={activeFile === file ? 'text-white/80' : 'text-neutral-400'} />
                  <span className="truncate">{file}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Main Editor/Viewer Area */}
        <div className="flex-1 min-w-0 flex bg-white dark:bg-[#1e1e1e] overflow-hidden">
          {/* Editor Pane (Left) */}
          <div className="flex-1 border-r border-neutral-200 dark:border-[#2d2d2d] overflow-y-auto custom-scrollbar p-6 bg-[#fafafa] dark:bg-[#1e1e1e] hidden md:block">
            <pre className="font-mono text-[13px] leading-relaxed text-neutral-800 dark:text-[#d4d4d4] whitespace-pre-wrap outline-none">
              {markdownFiles[activeFile as keyof typeof markdownFiles]}
            </pre>
          </div>
          
          {/* Preview Pane (Right) */}
          <div className="flex-1 overflow-y-auto custom-scrollbar p-8 bg-white dark:bg-[#1e1e1e] prose prose-sm dark:prose-invert max-w-none">
            <ReactMarkdown>
              {markdownFiles[activeFile as keyof typeof markdownFiles]}
            </ReactMarkdown>
          </div>
        </div>
      </div>
    </div>
  );
};

