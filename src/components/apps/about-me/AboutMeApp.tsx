import React, { useState } from 'react';
import { useWorkspaceStore } from "@/stores/workspace-store";
import { X, Minus, Maximize2, User, Code, GraduationCap, MapPin, Mail, ExternalLink, Briefcase, FileText, CheckCircle2 } from "lucide-react";
import { PERSONAL_INFO, SKILLS, SOCIALS } from "@/data/portfolio-data";

export const AboutMeApp = () => {
  const { closeApp, minimizeApp, maximizeApp } = useWorkspaceStore();
  const [activeTab, setActiveTab] = useState("profile");

  const tabs = [
    { id: "profile", label: "Profile", icon: User },
    { id: "skills", label: "Skills", icon: Code },
    { id: "education", label: "Education", icon: GraduationCap },
  ];

  return (
    <div className="flex h-full w-full flex-col bg-[#ececec] dark:bg-[#1e1e1e] text-[#333333] dark:text-[#cccccc] font-sans overflow-hidden select-none">
      {/* Title Bar */}
      <div className="flex h-12 items-center justify-between bg-[#f6f6f6] dark:bg-[#2d2d2d] px-4 shrink-0 cursor-default border-b border-black/10 dark:border-white/10">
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
        
        <div className="flex-1 text-center font-medium text-[13px] text-neutral-700 dark:text-neutral-300">
          About Me
        </div>
        <div className="w-[60px]" />
      </div>

      <div className="flex flex-1 min-w-0 overflow-hidden">
        {/* Sidebar */}
        <div className="w-[220px] bg-[#f5f5f5] dark:bg-[#252526] border-r border-black/5 dark:border-white/5 p-3 flex flex-col gap-1">
          <div className="flex flex-col items-center py-6 px-2 mb-2">
            <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-white dark:border-[#3c3c3c] shadow-sm mb-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/login-icon.jpeg" alt={PERSONAL_INFO.name} className="w-full h-full object-cover" />
            </div>
            <h2 className="text-[15px] font-semibold text-neutral-800 dark:text-neutral-200 text-center">{PERSONAL_INFO.name}</h2>
            <p className="text-[12px] text-neutral-500 dark:text-neutral-400 text-center">{PERSONAL_INFO.title}</p>
          </div>
          
          <div className="text-[11px] font-semibold text-neutral-400 uppercase tracking-wider mb-2 px-2 mt-4">Information</div>
          
          {tabs.map(tab => (
            <div 
              key={tab.id}
              className={`flex items-center gap-2 px-2 py-1.5 rounded-md cursor-pointer transition-colors ${activeTab === tab.id ? 'bg-blue-500 text-white shadow-sm' : 'hover:bg-black/5 dark:hover:bg-white/5 text-neutral-700 dark:text-neutral-300'}`}
              onClick={() => setActiveTab(tab.id)}
            >
              <tab.icon size={14} className={activeTab === tab.id ? 'text-white' : 'text-neutral-500 dark:text-neutral-400'} />
              <span className="text-[13px] font-medium truncate">{tab.label}</span>
            </div>
          ))}

          <div className="mt-auto flex justify-center gap-4 py-4">
            <a href={`mailto:${SOCIALS.email}`} className="text-neutral-500 hover:text-blue-500 transition-colors">
              <Mail size={18} />
            </a>
            <a href={SOCIALS.github} target="_blank" rel="noreferrer" className="text-neutral-500 hover:text-neutral-900 dark:hover:text-white transition-colors">
              <ExternalLink size={18} />
            </a>
            <a href={SOCIALS.linkedin} target="_blank" rel="noreferrer" className="text-neutral-500 hover:text-blue-600 transition-colors">
              <ExternalLink size={18} />
            </a>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 min-w-0 overflow-y-auto p-8 custom-scrollbar bg-white dark:bg-[#1e1e1e]">
          <div className="max-w-2xl mx-auto">
            {activeTab === "profile" && (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
                <div className="flex items-start gap-4 pb-6 border-b border-neutral-100 dark:border-neutral-800">
                  <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0 mt-1">
                    <User size={24} />
                  </div>
                  <div>
                    <h1 className="text-2xl font-bold text-neutral-900 dark:text-white mb-2">Professional Summary</h1>
                    <p className="text-[15px] leading-relaxed text-neutral-600 dark:text-neutral-400 whitespace-pre-wrap">
                      {PERSONAL_INFO.about.intro}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 pb-6 border-b border-neutral-100 dark:border-neutral-800">
                  <div className="w-12 h-12 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center text-green-600 dark:text-green-400 shrink-0 mt-1">
                    <Briefcase size={24} />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-neutral-900 dark:text-white mb-2">Current Goals</h2>
                    <p className="text-[15px] leading-relaxed text-neutral-600 dark:text-neutral-400">
                      {PERSONAL_INFO.about.goals}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col gap-4">
                  <h3 className="text-[13px] font-semibold text-neutral-400 uppercase tracking-wider">Contact Details</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center gap-3 p-3 rounded-lg bg-neutral-50 dark:bg-[#252526] border border-neutral-100 dark:border-neutral-800">
                      <MapPin size={18} className="text-neutral-500" />
                      <span className="text-[14px] text-neutral-700 dark:text-neutral-300">{PERSONAL_INFO.address}</span>
                    </div>
                    <div className="flex items-center gap-3 p-3 rounded-lg bg-neutral-50 dark:bg-[#252526] border border-neutral-100 dark:border-neutral-800">
                      <Mail size={18} className="text-neutral-500" />
                      <span className="text-[14px] text-neutral-700 dark:text-neutral-300">{SOCIALS.email}</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "skills" && (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
                <h1 className="text-2xl font-bold text-neutral-900 dark:text-white mb-6">Technical Skills</h1>
                
                <div className="grid gap-6">
                  {SKILLS.map((skillGroup, idx) => (
                    <div key={idx} className="bg-neutral-50 dark:bg-[#252526] rounded-xl p-5 border border-neutral-100 dark:border-neutral-800">
                      <h3 className="text-lg font-semibold text-neutral-800 dark:text-neutral-200 mb-4">{skillGroup.category}</h3>
                      <div className="flex flex-wrap gap-2">
                        {skillGroup.items.map((skill, i) => (
                          <div 
                            key={i} 
                            className="flex items-center gap-2 px-3 py-1.5 bg-white dark:bg-[#1e1e1e] border border-neutral-200 dark:border-[#3c3c3c] rounded-full shadow-sm hover:border-blue-500 dark:hover:border-blue-500 transition-colors"
                          >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={`/skills/${skill.image}`} alt={skill.skill_name} className="w-4 h-4 object-contain" />
                            <span className="text-[13px] font-medium text-neutral-700 dark:text-neutral-300">{skill.skill_name}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "education" && (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
                <h1 className="text-2xl font-bold text-neutral-900 dark:text-white mb-6">Education & Certifications</h1>
                
                <div className="bg-neutral-50 dark:bg-[#252526] rounded-xl p-6 border border-neutral-100 dark:border-neutral-800 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-bl-full -mr-16 -mt-16" />
                  
                  <div className="flex items-start gap-4 mb-6 relative z-10">
                    <div className="w-12 h-12 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0">
                      <GraduationCap size={24} />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-neutral-900 dark:text-white">{PERSONAL_INFO.education.degree}</h2>
                      <p className="text-[15px] font-medium text-blue-600 dark:text-blue-400">{PERSONAL_INFO.education.university}</p>
                      <p className="text-[13px] text-neutral-500 mt-1">{PERSONAL_INFO.education.timeline}</p>
                    </div>
                  </div>
                  
                  <div className="relative z-10 bg-white dark:bg-[#1e1e1e] p-4 rounded-lg border border-neutral-200 dark:border-neutral-700">
                    <h3 className="text-[13px] font-semibold text-neutral-500 uppercase tracking-wider mb-3">Key Highlights</h3>
                    <ul className="list-disc pl-5 space-y-2 text-[14px] text-neutral-700 dark:text-neutral-300">
                      {PERSONAL_INFO.education.courses.map((course, i) => (
                        <li key={i}>{course}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div>
                  <h3 className="text-[15px] font-bold text-neutral-900 dark:text-white mb-4 flex items-center gap-2">
                    <FileText size={18} className="text-blue-500" />
                    Certifications
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {PERSONAL_INFO.education.certifications.map((cert, i) => (
                      <div key={i} className="p-3 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#252526] flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-green-100 dark:bg-green-900/20 flex items-center justify-center text-green-600 shrink-0">
                          <CheckCircle2 size={16} />
                        </div>
                        <span className="text-[13px] font-medium text-neutral-800 dark:text-neutral-200">{cert}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
