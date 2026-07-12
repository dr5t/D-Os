"use client";

import React from "react";
import { SKILLS } from "@/data/portfolio-data";

export const SkillsSection: React.FC = () => {
  return (
    <div className="flex flex-col gap-6 p-2 max-w-2xl text-sm">
      {SKILLS.map((cat, idx) => (
        <div key={idx} className="flex flex-col gap-3">
          <h3 className="font-bold text-xs uppercase tracking-wider text-neutral-500 border-b border-neutral-200 dark:border-neutral-800 pb-1.5">
            {cat.category}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {cat.items.map((skill) => (
              <div key={skill.skill_name} className="flex flex-col gap-1.5">
                <div className="flex justify-between items-center text-xs font-semibold">
                  <span>{skill.skill_name}</span>
                  <span className="opacity-70 tabular-nums">{skill.level ?? 85}%</span>
                </div>
                {/* Progress Bar Container */}
                <div className="w-full h-2 bg-neutral-200 dark:bg-neutral-800 rounded-full overflow-hidden">
                  <div
                    style={{ width: `${skill.level ?? 85}%` }}
                    className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-full transition-all duration-1000 ease-out"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};
export default SkillsSection;
