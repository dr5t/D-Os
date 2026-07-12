"use client";

import React from "react";
import { PERSONAL_INFO } from "@/data/portfolio-data";
import { GraduationCap, Award, Calendar } from "lucide-react";

export const EducationSection: React.FC = () => {
  return (
    <div className="flex flex-col gap-6 p-2 max-w-2xl text-sm">
      {/* University card */}
      <div className="bg-neutral-200/40 dark:bg-neutral-800/30 border border-neutral-200/50 dark:border-neutral-800/50 p-5 rounded-xl flex gap-4 items-start">
        <div className="p-3 bg-indigo-500/10 rounded-lg text-indigo-500 shrink-0">
          <GraduationCap className="w-8 h-8" />
        </div>
        <div>
          <h2 className="text-lg font-bold tracking-tight">{PERSONAL_INFO.education.university}</h2>
          <p className="text-xs font-semibold text-indigo-500 mt-0.5">{PERSONAL_INFO.education.degree}</p>
          <div className="flex items-center gap-1.5 text-xs opacity-75 mt-2">
            <Calendar className="w-3.5 h-3.5" />
            <span>{PERSONAL_INFO.education.timeline}</span>
          </div>
        </div>
      </div>

      {/* Courses details */}
      <div>
        <h3 className="font-bold text-xs uppercase tracking-wider text-neutral-500 mb-3">Key Focus Courses</h3>
        <div className="flex flex-wrap gap-2">
          {PERSONAL_INFO.education.courses.map((course, idx) => (
            <span
              key={idx}
              className="text-xs font-semibold px-3 py-1.5 rounded-full bg-neutral-200/50 dark:bg-neutral-800/40 border border-neutral-200/30 dark:border-neutral-800/30"
            >
              {course}
            </span>
          ))}
        </div>
      </div>

      {/* Certifications list */}
      <div>
        <h3 className="font-bold text-xs uppercase tracking-wider text-neutral-500 mb-3">Professional Certifications</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {PERSONAL_INFO.education.certifications.map((cert, idx) => (
            <div
              key={idx}
              className="flex items-center gap-3 p-3 bg-neutral-200/20 dark:bg-neutral-800/20 rounded-lg border border-neutral-200/30 dark:border-neutral-800/20"
            >
              <Award className="w-4 h-4 text-amber-500 shrink-0" />
              <span className="text-xs font-semibold leading-snug">{cert}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
export default EducationSection;
