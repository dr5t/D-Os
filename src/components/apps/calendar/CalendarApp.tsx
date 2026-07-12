"use client";

import React, { useState } from "react";
import { Calendar, Pin, Star, CheckCircle, HelpCircle } from "lucide-react";

interface ScheduleEvent {
  title: string;
  category: "hackathon" | "education" | "leadership" | "future";
  date: string;
  description: string;
  status: "completed" | "active" | "planned";
}

export const CalendarApp: React.FC = () => {
  const [filter, setFilter] = useState<"all" | "hackathon" | "education" | "leadership" | "future">("all");

  const events: ScheduleEvent[] = [
    {
      title: "B.Sc IT Admission Uttaranchal University",
      category: "education",
      date: "August 2024",
      description: "Commenced study focusing on core concepts of programming, systems architecture and networks.",
      status: "completed",
    },
    {
      title: "EduChain Hackathon at NIT Jamshedpur",
      category: "hackathon",
      date: "August 2024",
      description: "Collaborative building session under high constraints, delivering functional prototypes and project reports.",
      status: "completed",
    },
    {
      title: "Google Gemini Campus Ambassador Appointment",
      category: "leadership",
      date: "Late 2024",
      description: "Formally onboarded to coordinate student workshops and represent Google's generative AI platforms on campus.",
      status: "active",
    },
    {
      title: "Google Lakecity Hackathon Udaipur",
      category: "hackathon",
      date: "January 2026",
      description: "Pitched working prototypes and presented project business decks to corporate tech panels.",
      status: "completed",
    },
    {
      title: "AWS Builder Group Leadership",
      category: "leadership",
      date: "Early 2026",
      description: "Appointed Lead representing AWS cloud practitioner learning tracks and organizing student tech circles.",
      status: "active",
    },
    {
      title: "Full Stack Portfolio OS Launch",
      category: "leadership",
      date: "July 2026",
      description: "Completed and released the macOS-themed personal digital workspace portfolio hub.",
      status: "completed",
    },
    {
      title: "B.Sc IT Graduation",
      category: "education",
      date: "Mid 2027",
      description: "Finalize study tracks and receive formal IT bachelor's credentials.",
      status: "planned",
    },
    {
      title: "Advance System Architecture & Distributed Engineering",
      category: "future",
      date: "Late 2027",
      description: "Pursue specialized learning programs or career tracks focusing on scale, Docker orchestration, and systems optimization.",
      status: "planned",
    },
  ];

  const filteredEvents = events.filter((e) => {
    if (filter === "all") return true;
    return e.category === filter;
  });

  return (
    <div className="w-full h-full flex text-neutral-800 dark:text-neutral-200 text-xs select-none bg-neutral-100 dark:bg-[#0f0f13]">
      {/* Sidebar Filter Menu */}
      <div className="w-36 bg-neutral-200/30 dark:bg-neutral-950/20 border-r border-neutral-300/30 dark:border-neutral-800/35 p-3 flex flex-col gap-4 shrink-0">
        <div>
          <div className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider px-2 mb-1">
            Calendar Filters
          </div>
          <div className="flex flex-col gap-0.5">
            {[
              { id: "all", label: "All Items" },
              { id: "education", label: "Education" },
              { id: "hackathon", label: "Hackathons" },
              { id: "leadership", label: "Leadership" },
              { id: "future", label: "Future Goals" },
            ].map((tab) => (
              <button
                key={tab.id}
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                onClick={() => setFilter(tab.id as any)}
                className={`w-full text-left px-2.5 py-1.5 rounded-lg font-bold cursor-pointer transition-colors ${
                  filter === tab.id
                    ? "bg-indigo-600 text-white"
                    : "hover:bg-neutral-200/70 dark:hover:bg-neutral-800/30"
                }`}
              >
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main schedule timeline pane */}
      <div className="flex-1 flex flex-col overflow-hidden bg-white/40 dark:bg-neutral-900/10">
        {/* Calendar top toolbar header */}
        <div className="h-11 bg-neutral-200/50 dark:bg-neutral-900/60 border-b border-neutral-300/30 dark:border-neutral-800/40 flex items-center justify-between px-4 shrink-0">
          <div className="flex items-center gap-1.5">
            <Calendar className="w-4 h-4 text-indigo-500" />
    // eslint-disable-next-line react/no-unescaped-entities
            <span className="font-bold">Shaurya's Milestones Roadmap</span>
          </div>
          <div className="flex items-center gap-1.5 opacity-60">
            <span>2024 - 2027</span>
          </div>
        </div>

        {/* Timeline list */}
        <div className="flex-1 overflow-auto p-5 flex flex-col gap-4">
          {filteredEvents.map((evt, idx) => {
            let statusIcon = <CheckCircle className="w-4 h-4 text-emerald-500" />;
            if (evt.status === "active") statusIcon = <Star className="w-4 h-4 text-amber-500 animate-pulse" />;
            else if (evt.status === "planned") statusIcon = <HelpCircle className="w-4 h-4 text-indigo-400" />;

            let catColor = "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400";
            if (evt.category === "hackathon") catColor = "bg-amber-500/10 text-amber-600 dark:text-amber-400";
            else if (evt.category === "leadership") catColor = "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400";
            else if (evt.category === "future") catColor = "bg-rose-500/10 text-rose-600 dark:text-rose-400";

            return (
              <div
                key={idx}
                className="flex gap-4 p-3 bg-white dark:bg-[#1a1a24] border border-neutral-200 dark:border-neutral-800/55 rounded-xl shadow-sm hover:border-neutral-300 dark:hover:border-neutral-700/60 transition-colors items-start"
              >
                <div className="shrink-0 mt-0.5">{statusIcon}</div>
                <div className="flex-1">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-1">
                    <h4 className="font-bold text-xs">{evt.title}</h4>
                    <span className={`text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${catColor}`}>
                      {evt.category}
                    </span>
                  </div>
                  <div className="text-[10px] text-neutral-500 mt-1 flex items-center gap-1.5">
                    <Pin className="w-3 h-3 text-neutral-400" />
                    <span>{evt.date}</span>
                  </div>
                  <p className="text-[11px] opacity-75 mt-2 leading-relaxed">
                    {evt.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
export default CalendarApp;
