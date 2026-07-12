"use client";

import React from "react";
import { PERSONAL_INFO } from "@/data/portfolio-data";
import { Download, Printer, ExternalLink } from "lucide-react";
import { useWorkspaceStore } from "@/stores/workspace-store";

export const ResumeSection: React.FC = () => {
  const openApp = useWorkspaceStore((state) => state.openApp);

  const handleLaunchResume = () => {
    openApp("finder"); // fallback, or we open a standalone app
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="flex flex-col gap-4 p-2 max-w-2xl text-sm">
      {/* Action panel */}
      <div className="flex justify-between items-center bg-neutral-200/40 dark:bg-neutral-800/30 p-3 rounded-lg border border-neutral-200/50 dark:border-neutral-800/50">
        <span className="text-xs font-semibold opacity-85">Shaurya_Tiwari_Resume.pdf</span>
        <div className="flex gap-2">
          <button
            onClick={handlePrint}
            className="p-1.5 hover:bg-neutral-200 dark:hover:bg-neutral-700 rounded transition-colors text-neutral-600 dark:text-neutral-300 cursor-pointer"
            title="Print Resume"
          >
            <Printer className="w-4 h-4" />
          </button>
          <a
            href="/resume.pdf"
            download="Shaurya_Tiwari_Resume.pdf"
            className="p-1.5 hover:bg-neutral-200 dark:hover:bg-neutral-700 rounded transition-colors text-neutral-600 dark:text-neutral-300 flex items-center justify-center cursor-pointer"
            title="Download PDF"
          >
            <Download className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Mini Sheet Document Preview */}
      <div className="bg-white text-neutral-900 border border-neutral-200 rounded-lg p-6 shadow-md font-sans max-h-[500px] overflow-y-auto">
        <div className="text-center border-b pb-4">
          <h2 className="text-xl font-bold tracking-tight uppercase">{PERSONAL_INFO.name}</h2>
          <p className="text-[10px] font-semibold text-neutral-500 mt-1 uppercase tracking-wide">
            {PERSONAL_INFO.subtitle}
          </p>
          <p className="text-[10px] text-neutral-500 mt-1">
            Dehradun, India | {PERSONAL_INFO.email} | github.com/dr5t
          </p>
        </div>

        {/* Summary */}
        <div className="mt-4">
          <h4 className="text-xs font-bold text-neutral-800 uppercase border-b pb-1 tracking-wider">
            Professional Summary
          </h4>
          <p className="text-[11px] leading-relaxed text-neutral-600 mt-2">
            Dynamic Information Technology student and full-stack developer with experience in organizing tech events, leading developer developer communities, and building responsive web/mobile applications. Proven leadership track record representing major brands like Google Gemini and AWS.
          </p>
        </div>

        {/* Experience */}
        <div className="mt-4">
          <h4 className="text-xs font-bold text-neutral-800 uppercase border-b pb-1 tracking-wider">
            Work Experience & Internships
          </h4>
          <div className="flex flex-col gap-3 mt-2">
            <div>
              <div className="flex justify-between text-[11px] font-bold text-neutral-800">
                <span>AWS Cloud Computing Intern</span>
                <span className="font-semibold text-neutral-500">AWS</span>
              </div>
              <p className="text-[10px] leading-relaxed text-neutral-600 mt-1">
                Acquired expertise in cloud architectures, AWS systems (EC2, S3, IAM, CloudWatch), and deployment fundamentals.
              </p>
            </div>
            <div>
              <div className="flex justify-between text-[11px] font-bold text-neutral-800">
                <span>Web Developer Intern</span>
                <span className="font-semibold text-neutral-500">Oasis Infobyte</span>
              </div>
              <p className="text-[10px] leading-relaxed text-neutral-600 mt-1">
                Built and debugged responsive user interfaces, integrated frontend layouts, and optimized database endpoints.
              </p>
            </div>
          </div>
        </div>

        {/* Education */}
        <div className="mt-4">
          <h4 className="text-xs font-bold text-neutral-800 uppercase border-b pb-1 tracking-wider">
            Education
          </h4>
          <div className="flex justify-between text-[11px] font-bold text-neutral-800 mt-2">
            <span>B.Sc in Information Technology</span>
            <span className="font-semibold text-neutral-500">Uttaranchal University</span>
          </div>
          <p className="text-[10px] text-neutral-500 mt-0.5">2024 - Present | GPA: 8.5/10.0</p>
        </div>
      </div>
    </div>
  );
};
export default ResumeSection;
