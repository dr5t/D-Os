import React, { useState } from 'react';
import { useWorkspaceStore } from "@/stores/workspace-store";
import { X, Minus, Maximize2, ChevronRight, ChevronDown, Folder, Code, Play, GitBranch, Search, LayoutDashboard } from "lucide-react";
import { PROJECTS } from "@/data/portfolio-data";
import ReactMarkdown from 'react-markdown';

export const DeveloperWorkspaceApp = () => {
  const { closeApp, minimizeApp, maximizeApp } = useWorkspaceStore();
  const [selectedProject, setSelectedProject] = useState(PROJECTS[0]?.title || "");
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [expandedFolders, setExpandedFolders] = useState<Record<string, boolean>>({
    "featured": true,
    "mobile": false,
    "research": false
  });

  const toggleFolder = (folder: string) => {
    setExpandedFolders(prev => ({ ...prev, [folder]: !prev[folder] }));
  };

  const project = PROJECTS.find(p => p.title === selectedProject) || PROJECTS[0];

  const renderFileTree = (projects: typeof PROJECTS, folderId: string, folderName: string) => (
    <div className="mb-2">
      <div 
        className="flex items-center gap-1 px-2 py-1 hover:bg-[#2a2d2e] cursor-pointer text-[#cccccc] font-medium"
        onClick={() => toggleFolder(folderId)}
      >
        {expandedFolders[folderId] ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
        <Folder size={14} className="text-[#dcb67a]" />
        <span className="text-[11px] uppercase tracking-wider">{folderName}</span>
      </div>
      {expandedFolders[folderId] && (
        <div className="pl-6">
          {projects.map(p => (
            <div 
              key={p.title}
              className={`flex items-center gap-2 px-2 py-1 hover:bg-[#2a2d2e] cursor-pointer text-[#cccccc] text-[13px] ${selectedProject === p.title ? 'bg-[#37373d] text-white' : ''}`}
              onClick={() => setSelectedProject(p.title)}
            >
              <Code size={14} className="text-[#519aba]" />
              <span className="truncate">{p.title}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <div className="flex h-full w-full flex-col bg-[#1e1e1e] text-[#cccccc] font-sans overflow-hidden select-none border border-[#3c3c3c] rounded-lg shadow-2xl">
      {/* Title Bar */}
      <div className="flex h-9 items-center justify-between bg-[#333333] px-3 shrink-0 cursor-default border-b border-[#252526]">
        <div className="flex items-center gap-[8px] group/tl shrink-0 w-[60px]">
          <button onClick={(e) => { e.stopPropagation(); closeApp("developer-workspace"); }} className="w-3 h-3 rounded-full bg-[#ff5f57] border border-[#e0443e]/60 flex items-center justify-center shadow-sm">
            <X className="w-[6px] h-[6px] opacity-0 group-hover/tl:opacity-100 text-[#4d0000]" />
          </button>
          <button onClick={(e) => { e.stopPropagation(); minimizeApp("developer-workspace"); }} className="w-3 h-3 rounded-full bg-[#febc2e] border border-[#dea123]/60 flex items-center justify-center shadow-sm">
            <Minus className="w-[6px] h-[6px] opacity-0 group-hover/tl:opacity-100 text-[#5a3d00]" />
          </button>
          <button onClick={(e) => { e.stopPropagation(); maximizeApp("developer-workspace"); }} className="w-3 h-3 rounded-full bg-[#28c840] border border-[#1aab29]/60 flex items-center justify-center shadow-sm">
            <Maximize2 className="w-[6px] h-[6px] opacity-0 group-hover/tl:opacity-100 text-[#0a4d00]" />
          </button>
        </div>
        
        <div className="flex-1 text-center text-[12px] text-[#cccccc]">
          {project?.title || "Developer Workspace"} - Visual Studio Code
        </div>
        <div className="w-[60px]" /> {/* Spacer for centering */}
      </div>

      <div className="flex flex-1 min-w-0 overflow-hidden">
        {/* Activity Bar */}
        <div className="w-12 bg-[#333333] flex flex-col items-center py-2 gap-4 shrink-0 border-r border-[#252526]">
          <div className="p-2 cursor-pointer text-white border-l-2 border-[#007acc]" onClick={() => setIsSidebarOpen(!isSidebarOpen)}><Folder size={24} /></div>
          <div className="p-2 cursor-pointer text-[#858585] hover:text-white"><Search size={24} /></div>
          <div className="p-2 cursor-pointer text-[#858585] hover:text-white"><GitBranch size={24} /></div>
          <div className="p-2 cursor-pointer text-[#858585] hover:text-white"><Play size={24} /></div>
          <div className="p-2 cursor-pointer text-[#858585] hover:text-white"><LayoutDashboard size={24} /></div>
        </div>

        {/* Sidebar */}
        {isSidebarOpen && (
          <div className="w-64 bg-[#252526] flex flex-col shrink-0 border-r border-[#333333]">
            <div className="h-8 px-4 flex items-center text-[11px] uppercase tracking-wider text-[#cccccc] font-medium">
              Explorer
            </div>
            <div className="flex-1 overflow-y-auto py-2">
              {renderFileTree(PROJECTS.slice(0, 4), "featured", "Featured")}
              {renderFileTree(PROJECTS.slice(4, 5), "mobile", "Mobile")}
              {renderFileTree(PROJECTS.slice(5), "research", "Research")}
            </div>
          </div>
        )}

        {/* Main Editor Area */}
        <div className="flex-1 min-w-0 flex flex-col bg-[#1e1e1e] overflow-hidden">
          {/* Tabs */}
          <div className="flex h-9 bg-[#2d2d2d] shrink-0 overflow-x-auto custom-scrollbar">
            <div className="flex items-center gap-2 px-3 py-1 bg-[#1e1e1e] text-white border-t-2 border-[#007acc] min-w-[120px] max-w-[200px] cursor-pointer">
              <Code size={14} className="text-[#519aba]" />
              <span className="text-[13px] truncate">{project?.title || "untitled"}</span>
              <X size={14} className="ml-auto opacity-50 hover:opacity-100 rounded hover:bg-[#333333]" />
            </div>
          </div>
          
          {/* Editor Content */}
          <div className="flex-1 overflow-y-auto p-6 md:p-10 custom-scrollbar text-[#d4d4d4]">
            {project ? (
              <div className="max-w-4xl mx-auto">
                <div className="mb-8">
                  <h1 className="text-3xl font-bold text-white mb-2">{project.title}</h1>
                  <p className="text-xl text-[#9cdcfe] mb-4">{project.description}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.techStack?.map(tag => (
                      <span key={tag} className="px-2 py-1 border border-[#3c3c3c] rounded text-[#ce9178] text-[11px]">
                        {tag}
                      </span>
                    ))}
                  </div>

                  {project.image && (
                    <div className="rounded-lg overflow-hidden border border-[#3c3c3c] mb-8 bg-black">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={project.image} alt={project.title} className="w-full h-auto object-cover opacity-90 hover:opacity-100 transition-opacity" />
                    </div>
                  )}
                </div>

                <div className="prose prose-invert prose-pre:bg-[#1e1e1e] prose-pre:border prose-pre:border-[#3c3c3c] max-w-none">
                  {project.details ? (
                    <ReactMarkdown>{project.details}</ReactMarkdown>
                  ) : (
                    <div>
                      <p className="text-[#d4d4d4] text-[15px] leading-relaxed mb-6">{project.description}</p>
                      
                      <h3 className="text-[#569cd6] text-lg font-semibold mt-8 mb-4">Project Overview</h3>
                      <p className="mb-4">This project demonstrates expertise in frontend architecture, state management, and building native-feeling web applications.</p>
                      
                      <h3 className="text-[#569cd6] text-lg font-semibold mt-8 mb-4">Tech Stack</h3>
                      <ul className="list-disc pl-5 mb-4 space-y-1">
                        <li>React & Next.js</li>
                        <li>TypeScript</li>
                        <li>Tailwind CSS</li>
                        <li>Zustand</li>
                      </ul>
                      
                      <div className="mt-8 flex gap-4">
                        {project.link && (
                          <a 
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 px-4 py-2 bg-[#0e639c] hover:bg-[#1177bb] rounded text-white text-sm font-medium transition-colors"
                          >
                            <Play size={16} />
                            View Live Project
                          </a>
                        )}
                        {project.github && (
                          <a 
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 px-4 py-2 bg-[#3c3c3c] hover:bg-[#4d4d4d] rounded text-white text-sm font-medium transition-colors"
                          >
                            <Code size={16} />
                            Source Code
                          </a>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="flex h-full items-center justify-center text-[#858585]">
                Select a project from the Explorer to view details.
              </div>
            )}
          </div>
          
          {/* Status Bar */}
          <div className="h-6 bg-[#007acc] text-white flex items-center px-2 text-[11px] shrink-0 justify-between cursor-default">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1 hover:bg-white/20 px-1 py-0.5 rounded transition-colors"><GitBranch size={12} /> main*</span>
              <span className="flex items-center gap-1 hover:bg-white/20 px-1 py-0.5 rounded transition-colors"><X size={12} className="text-[#ff5f57]" /> 0 <AlertTriangle size={12} className="text-[#febc2e]" /> 0</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="hover:bg-white/20 px-1 py-0.5 rounded transition-colors">Ln 1, Col 1</span>
              <span className="hover:bg-white/20 px-1 py-0.5 rounded transition-colors">UTF-8</span>
              <span className="hover:bg-white/20 px-1 py-0.5 rounded transition-colors">TypeScript React</span>
              <span className="hover:bg-white/20 px-1 py-0.5 rounded transition-colors">Prettier</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Dummy component for AlertTriangle
const AlertTriangle = ({ size, className }: { size: number, className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>
);
