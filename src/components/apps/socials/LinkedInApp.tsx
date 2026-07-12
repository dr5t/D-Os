"use client";

import React, { useState } from "react";
import { SOCIALS } from "@/data/portfolio-data";
import { Users, Briefcase, GraduationCap, ExternalLink, Plus } from "lucide-react";

export const LinkedInApp: React.FC = () => {
  const [connected, setConnected] = useState(false);

  return (
    <div className="w-full h-full flex flex-col text-neutral-800 dark:text-neutral-200 text-xs select-none bg-neutral-100 dark:bg-[#0a0a0d] overflow-y-auto">
      
      {/* LinkedIn Profile Banner Card */}
      <div className="bg-white dark:bg-[#1a1a24] border-b border-neutral-200 dark:border-neutral-850 flex flex-col relative">
        {/* Banner colored block background */}
        <div className="h-20 bg-gradient-to-r from-blue-700 via-indigo-700 to-indigo-800 relative z-0" />
        
        {/* Avatar & actions details */}
        <div className="px-6 pb-5 flex flex-col sm:flex-row justify-between items-end gap-4 relative z-10 -mt-8">
          <div className="w-20 h-20 rounded-full bg-white dark:bg-neutral-900 border-4 border-white dark:border-neutral-900 shadow-md flex items-center justify-center font-bold text-2xl overflow-hidden shrink-0 select-none">
            <div className="w-full h-full bg-blue-600 text-white flex items-center justify-center font-bold">
              ST
            </div>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setConnected(!connected)}
              className={`py-1.5 px-4 font-bold rounded-full transition-colors flex items-center gap-1 cursor-pointer ${
                connected 
                  ? "bg-neutral-200 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300"
                  : "bg-blue-600 hover:bg-blue-700 text-white"
              }`}
            >
              {connected ? (
                <span>Connected</span>
              ) : (
                <>
                  <Plus className="w-3.5 h-3.5" />
                  <span>Connect</span>
                </>
              )}
            </button>
            <a
              href={SOCIALS.linkedin}
              target="_blank"
              rel="noreferrer"
              className="py-1.5 px-4 bg-neutral-200 dark:bg-neutral-800 hover:bg-neutral-300 dark:hover:bg-neutral-700 font-bold rounded-full transition-colors flex items-center gap-1.5 cursor-pointer text-neutral-700 dark:text-neutral-300"
            >
              <span>View Profile</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

        {/* Text information */}
        <div className="px-6 pb-5">
          <h3 className="text-base font-bold tracking-tight">Shaurya Tiwari</h3>
          <p className="text-xs opacity-75 mt-0.5">Google Gemini Campus Ambassador | Full Stack Developer | Student Leader</p>
          <div className="flex items-center gap-1.5 text-[10px] text-neutral-500 mt-2">
            <Users className="w-3.5 h-3.5 text-neutral-400" />
            <span className="font-semibold text-indigo-500">500+ connections</span>
            <span>• Dehradun, India</span>
          </div>
        </div>
      </div>

      {/* Main timeline elements */}
      <div className="p-6 flex flex-col gap-6">
        
        {/* Summary */}
        <div className="bg-white dark:bg-[#1a1a24] border border-neutral-200 dark:border-neutral-850 p-4 rounded-xl shadow-sm flex flex-col gap-2 select-text">
          <h4 className="text-[10px] uppercase font-bold text-neutral-400">About Profile Summary</h4>
          <p className="text-xs font-medium leading-relaxed opacity-90">
            Highly motivated software engineer currently building full-stack web/mobile application architectures. Leading campus technology initiatives representing major brands like Google Gemini and AWS builder groups. Open for full-stack developer internships and full-time junior positions.
          </p>
        </div>

        {/* Experience lists */}
        <div className="bg-white dark:bg-[#1a1a24] border border-neutral-200 dark:border-neutral-850 p-4 rounded-xl shadow-sm flex flex-col gap-3">
          <h4 className="text-[10px] uppercase font-bold text-neutral-400 flex items-center gap-1.5 select-none">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Professional Work Milestones</span>
          </h4>
          <div className="flex flex-col gap-4">
            <div>
              <h5 className="font-bold text-xs">AWS Cloud Computing Intern</h5>
              <p className="text-[10px] text-neutral-500 dark:text-neutral-400 mt-0.5">Amazon Web Services • Internship</p>
              <p className="text-[10px] opacity-75 mt-1.5 leading-relaxed">
                Focused on infrastructure design, storage buckets configurations, virtual compute environments deployment.
              </p>
            </div>
            <div className="border-t border-neutral-100 dark:border-neutral-800/40 my-1" />
            <div>
              <h5 className="font-bold text-xs">Web Developer Intern</h5>
              <p className="text-[10px] text-neutral-500 dark:text-neutral-400 mt-0.5">Oasis Infobyte • Internship</p>
              <p className="text-[10px] opacity-75 mt-1.5 leading-relaxed">
                Assisted in designing responsive UI layouts, debugging web assets, integrating backend APIs.
              </p>
            </div>
          </div>
        </div>

        {/* Education */}
        <div className="bg-white dark:bg-[#1a1a24] border border-neutral-200 dark:border-neutral-850 p-4 rounded-xl shadow-sm flex flex-col gap-3">
          <h4 className="text-[10px] uppercase font-bold text-neutral-400 flex items-center gap-1.5 select-none">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Education Credentials</span>
          </h4>
          <div>
            <h5 className="font-bold text-xs">Bachelor of Science in Information Technology</h5>
            <p className="text-[10px] text-neutral-500 dark:text-neutral-400 mt-0.5">Uttaranchal University, Dehradun</p>
            <p className="text-[10px] opacity-60 mt-1">2024 - Present</p>
          </div>
        </div>

      </div>
    </div>
  );
};
export default LinkedInApp;
