"use client";

import React from "react";
import { PERSONAL_INFO } from "@/data/portfolio-data";
import { User, Award, Milestone } from "lucide-react";

export const AboutSection: React.FC = () => {
  return (
    <div className="flex flex-col gap-6 p-2 max-w-2xl text-sm leading-relaxed">
      {/* Intro Card */}
      <div className="flex flex-col sm:flex-row items-center gap-6 bg-neutral-200/40 dark:bg-neutral-800/30 border border-neutral-200/50 dark:border-neutral-800/50 p-5 rounded-xl">
        <div className="w-20 h-20 rounded-full bg-indigo-600 flex items-center justify-center text-white font-bold text-3xl shadow-md border-2 border-white/20 select-none shrink-0">
          S
        </div>
        <div className="flex-1 text-center sm:text-left">
          <h2 className="text-xl font-bold tracking-tight">{PERSONAL_INFO.name}</h2>
          <p className="text-xs font-semibold text-indigo-500 mt-0.5">{PERSONAL_INFO.subtitle}</p>
          <p className="text-xs opacity-75 mt-1">{PERSONAL_INFO.address}</p>
        </div>
      </div>

      {/* Details segments */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Intro */}
        <div className="flex gap-3">
          <User className="w-5 h-5 text-indigo-500 shrink-0 mt-0.5" />
          <div>
            <h3 className="font-bold text-xs uppercase tracking-wider text-neutral-500">Introduction</h3>
            <p className="mt-1 text-xs opacity-85">{PERSONAL_INFO.about.intro}</p>
          </div>
        </div>

        {/* Goals */}
        <div className="flex gap-3">
          <Award className="w-5 h-5 text-indigo-500 shrink-0 mt-0.5" />
          <div>
            <h3 className="font-bold text-xs uppercase tracking-wider text-neutral-500">Career Goals</h3>
            <p className="mt-1 text-xs opacity-85">{PERSONAL_INFO.about.goals}</p>
          </div>
        </div>

        {/* Current Focus */}
        <div className="flex gap-3">
          <Milestone className="w-5 h-5 text-indigo-500 shrink-0 mt-0.5" />
          <div>
            <h3 className="font-bold text-xs uppercase tracking-wider text-neutral-500">Current Focus</h3>
            <p className="mt-1 text-xs opacity-85">{PERSONAL_INFO.about.focus}</p>
          </div>
        </div>

        {/* Developer Journey */}
        <div className="flex gap-3">
          <User className="w-5 h-5 text-indigo-500 shrink-0 mt-0.5" />
          <div>
            <h3 className="font-bold text-xs uppercase tracking-wider text-neutral-500">Developer Journey</h3>
            <p className="mt-1 text-xs opacity-85">{PERSONAL_INFO.about.journey}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
export default AboutSection;
