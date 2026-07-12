"use client";

import React, { useState } from "react";
import { PERSONAL_INFO, EXPERIENCE, INTERNSHIPS } from "@/data/portfolio-data";
import { Download, Printer, FileText, Calendar, GraduationCap, Briefcase } from "lucide-react";

export const ResumeApp: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"document" | "timeline">("document");

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="w-full h-full flex flex-col text-neutral-800 dark:text-neutral-200 text-xs bg-neutral-100 dark:bg-[#0f0f13] select-none">
      {/* Resume app header */}
      <div className="h-11 bg-neutral-200/50 dark:bg-neutral-900/60 border-b border-neutral-300/30 dark:border-neutral-800/40 flex items-center justify-between px-4 shrink-0">
        {/* Tab Selector */}
        <div className="flex bg-neutral-300/45 dark:bg-neutral-800/40 p-0.5 rounded-lg border border-neutral-300/25 dark:border-neutral-700/20">
          <button
            onClick={() => setActiveTab("document")}
            className={`px-3 py-1 rounded-md transition-colors cursor-pointer font-bold ${
              activeTab === "document" ? "bg-white dark:bg-neutral-700 shadow-sm" : "opacity-60"
            }`}
          >
            Curriculum Vitae
          </button>
          <button
            onClick={() => setActiveTab("timeline")}
            className={`px-3 py-1 rounded-md transition-colors cursor-pointer font-bold ${
              activeTab === "timeline" ? "bg-white dark:bg-neutral-700 shadow-sm" : "opacity-60"
            }`}
          >
            Interactive Timeline
          </button>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2">
          <button
            onClick={handlePrint}
            className="px-2.5 py-1 rounded bg-neutral-300/50 dark:bg-neutral-800/40 hover:bg-neutral-300 dark:hover:bg-neutral-700 cursor-pointer font-bold transition-colors flex items-center gap-1.5"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print</span>
          </button>
          <a
            href="/resume.pdf"
            download="Shaurya_Tiwari_Resume.pdf"
            className="px-2.5 py-1 rounded bg-indigo-600 hover:bg-indigo-700 text-white cursor-pointer font-bold transition-colors flex items-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download PDF</span>
          </a>
        </div>
      </div>

      {/* Content pane */}
      <div className="flex-1 overflow-auto p-6 flex justify-center">
        {activeTab === "document" ? (
          /* Classical Document view */
          <div className="bg-white text-neutral-900 border border-neutral-200 rounded-xl p-8 shadow-md font-sans w-full max-w-xl max-h-full overflow-y-auto select-text select-all">
            <div className="text-center border-b pb-4">
              <h2 className="text-2xl font-bold tracking-tight uppercase">{PERSONAL_INFO.name}</h2>
              <p className="text-xs font-semibold text-indigo-600 mt-1 uppercase tracking-wide">
                {PERSONAL_INFO.subtitle}
              </p>
              <p className="text-xs text-neutral-500 mt-1.5 leading-snug">
                Dehradun, India | {PERSONAL_INFO.email} | github.com/dr5t
              </p>
            </div>

            {/* Profile Summary */}
            <div className="mt-5">
              <h4 className="text-xs font-bold text-neutral-800 uppercase border-b pb-1 tracking-wider">
                About Me
              </h4>
              <p className="text-xs leading-relaxed text-neutral-600 mt-2">
                {PERSONAL_INFO.about.intro} {PERSONAL_INFO.about.journey}
              </p>
            </div>

            {/* Experience */}
            <div className="mt-5">
              <h4 className="text-xs font-bold text-neutral-800 uppercase border-b pb-1 tracking-wider">
                Internships & Work experience
              </h4>
              <div className="flex flex-col gap-4 mt-3">
                {INTERNSHIPS.map((intern, idx) => (
                  <div key={idx}>
                    <div className="flex justify-between text-xs font-bold text-neutral-800">
                      <span>{intern.title}</span>
                      <span className="font-semibold text-neutral-500">{intern.company}</span>
                    </div>
                    <p className="text-xs leading-relaxed text-neutral-600 mt-1">
                      {intern.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Education */}
            <div className="mt-5">
              <h4 className="text-xs font-bold text-neutral-800 uppercase border-b pb-1 tracking-wider">
                Education Timeline
              </h4>
              <div className="flex justify-between text-xs font-bold text-neutral-800 mt-2">
                <span>{PERSONAL_INFO.education.degree}</span>
                <span className="font-semibold text-neutral-500">{PERSONAL_INFO.education.university}</span>
              </div>
              <p className="text-xs text-neutral-500 mt-0.5">{PERSONAL_INFO.education.timeline}</p>
            </div>
          </div>
        ) : (
          /* Interactive Timeline view */
          <div className="w-full max-w-xl flex flex-col gap-6 pl-4 py-2 border-l border-neutral-300 dark:border-neutral-800">
            {/* Combine internships and hackathons chronologically */}
            <div className="relative flex flex-col gap-6">
              {/* College marker */}
              <div className="relative pl-6">
                <span className="absolute -left-[23px] top-0.5 p-1 bg-indigo-500 rounded-full text-white border-4 border-neutral-100 dark:border-[#0f0f13] shadow shrink-0">
                  <GraduationCap className="w-3 h-3" />
                </span>
                <h4 className="font-bold text-sm">B.Sc in Information Technology</h4>
                <p className="text-[10px] font-semibold text-indigo-500 mt-0.5">Uttaranchal University | 2024 - Present</p>
                <p className="text-xs opacity-75 mt-1.5 leading-relaxed">
                  Focusing on cloud configurations, modern frontend, database architectures, and data structures.
                </p>
              </div>

              {/* AWS intern marker */}
              <div className="relative pl-6">
                <span className="absolute -left-[23px] top-0.5 p-1 bg-amber-500 rounded-full text-white border-4 border-neutral-100 dark:border-[#0f0f13] shadow shrink-0">
                  <Briefcase className="w-3 h-3" />
                </span>
                <h4 className="font-bold text-sm">AWS Cloud Computing Intern</h4>
                <p className="text-[10px] font-semibold text-indigo-500 mt-0.5">Amazon Web Services (AWS) | Internship</p>
                <p className="text-xs opacity-75 mt-1.5 leading-relaxed">
                  Deep dived into cloud fundamentals: S3 storage buckets, EC2 virtual instances, VPC configurations, and developer tools.
                </p>
              </div>

              {/* Oasis Intern marker */}
              <div className="relative pl-6">
                <span className="absolute -left-[23px] top-0.5 p-1 bg-emerald-500 rounded-full text-white border-4 border-neutral-100 dark:border-[#0f0f13] shadow shrink-0">
                  <Briefcase className="w-3 h-3" />
                </span>
                <h4 className="font-bold text-sm">Web Developer Intern</h4>
                <p className="text-[10px] font-semibold text-indigo-500 mt-0.5">Oasis Infobyte | Internship</p>
                <p className="text-xs opacity-75 mt-1.5 leading-relaxed">
                  Engineered layout components, designed responsive UI screens, integrated backend APIs, and corrected workflow bottlenecks.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
export default ResumeApp;
