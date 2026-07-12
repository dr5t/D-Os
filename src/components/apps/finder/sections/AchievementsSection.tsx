"use client";

import React from "react";
import { AMBASSADOR_ROLES } from "@/data/portfolio-data";
import { Award, Compass } from "lucide-react";

export const AchievementsSection: React.FC = () => {
  return (
    <div className="flex flex-col gap-5 p-2 max-w-2xl text-sm">
      <h3 className="font-bold text-xs uppercase tracking-wider text-neutral-500">
        Campus Leadership & Achievements
      </h3>

      <div className="flex flex-col gap-4">
        {AMBASSADOR_ROLES.map((role, idx) => (
          <div
            key={idx}
            className="flex gap-4 p-4 bg-neutral-200/30 dark:bg-neutral-800/20 border border-neutral-200/30 dark:border-neutral-800/20 rounded-xl items-start group hover:border-indigo-500/30 transition-colors"
          >
            <div className="p-2.5 bg-amber-500/10 rounded-lg text-amber-500 shrink-0">
              <Award className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <h4 className="font-bold text-sm leading-tight group-hover:text-indigo-500 transition-colors">
                {role.title}
              </h4>
              <p className="text-xs font-semibold text-neutral-500 mt-1">{role.company}</p>
              <p className="text-xs opacity-75 mt-2 leading-relaxed">{role.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
export default AchievementsSection;
