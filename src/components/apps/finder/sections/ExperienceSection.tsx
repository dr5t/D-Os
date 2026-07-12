"use client";

import React, { useState } from "react";
import { EXPERIENCE, INTERNSHIPS } from "@/data/portfolio-data";
import { Briefcase, Calendar, Award, Star } from "lucide-react";

export const ExperienceSection: React.FC = () => {
  const [tab, setTab] = useState<"internships" | "hackathons">("internships");

  return (
    <div className="flex flex-col gap-5 p-2 max-w-2xl text-sm">
      {/* Sub tabs */}
      <div className="flex gap-2 border-b border-neutral-200 dark:border-neutral-800 pb-2">
        <button
          onClick={() => setTab("internships")}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
            tab === "internships"
              ? "bg-indigo-600 text-white"
              : "hover:bg-neutral-200/50 dark:hover:bg-neutral-800/40"
          }`}
        >
          Work & Internships
        </button>
        <button
          onClick={() => setTab("hackathons")}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
            tab === "hackathons"
              ? "bg-indigo-600 text-white"
              : "hover:bg-neutral-200/50 dark:hover:bg-neutral-800/40"
          }`}
        >
          Hackathons & Activities
        </button>
      </div>

      {/* Content */}
      <div className="flex flex-col gap-4">
        {tab === "internships" &&
          INTERNSHIPS.map((intern, idx) => (
            <div
              key={idx}
              className="flex gap-4 p-4 bg-neutral-200/30 dark:bg-neutral-800/20 border border-neutral-200/30 dark:border-neutral-800/20 rounded-xl items-start"
            >
              <div className="p-2.5 bg-indigo-500/10 rounded-lg text-indigo-500 shrink-0">
                <Briefcase className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-sm leading-tight">{intern.title}</h3>
                <p className="text-xs font-semibold text-indigo-500 mt-1">{intern.company}</p>
                <p className="text-xs opacity-75 mt-2 leading-relaxed">{intern.description}</p>
              </div>
            </div>
          ))}

        {tab === "hackathons" &&
          EXPERIENCE.map((exp, idx) => (
            <div
              key={idx}
              className="flex gap-4 p-4 bg-neutral-200/30 dark:bg-neutral-800/20 border border-neutral-200/30 dark:border-neutral-800/20 rounded-xl items-start"
            >
              <div className="p-2.5 bg-amber-500/10 rounded-lg text-amber-500 shrink-0">
                <Star className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start gap-2">
                  <div>
                    <h3 className="font-bold text-sm leading-tight">{exp.title}</h3>
                    <p className="text-xs font-semibold text-neutral-500 mt-1">{exp.company}</p>
                  </div>
                  <div className="flex items-center gap-1 opacity-70 text-[10px] whitespace-nowrap bg-neutral-200 dark:bg-neutral-800 px-2 py-0.5 rounded-full border border-neutral-300 dark:border-neutral-700">
                    <Calendar className="w-3 h-3" />
                    <span>{exp.date}</span>
                  </div>
                </div>
                <p className="text-xs opacity-75 mt-2.5 leading-relaxed">{exp.description}</p>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
};
export default ExperienceSection;
