"use client";

import React from "react";
import { PROJECTS } from "@/data/portfolio-data";
import { useWorkspaceStore } from "@/stores/workspace-store";
import { Code, ExternalLink, Monitor } from "lucide-react";
import { GithubIcon } from "@/components/icons/BrandIcons";

export const ProjectsSection: React.FC = () => {
  const openApp = useWorkspaceStore((state) => state.openApp);

  const handleLaunchProjectsApp = () => {
    openApp("projects");
  };

  return (
    <div className="flex flex-col gap-5 p-2 max-w-3xl text-sm">
      <div className="flex justify-between items-center">
        <h3 className="font-bold text-xs uppercase tracking-wider text-neutral-500">
          Projects Gallery
        </h3>
        <button
          onClick={handleLaunchProjectsApp}
          className="text-xs font-bold text-indigo-500 hover:text-indigo-600 transition-colors flex items-center gap-1.5 cursor-pointer"
        >
          <Monitor className="w-3.5 h-3.5" />
          <span>Launch Projects Studio</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {PROJECTS.map((proj, idx) => (
          <div
            key={idx}
            className="flex flex-col bg-neutral-200/30 dark:bg-neutral-800/20 border border-neutral-200/40 dark:border-neutral-800/30 rounded-xl overflow-hidden group shadow-sm hover:shadow-md transition-all duration-200"
          >
            {/* Project Card Head */}
            <div className="p-4 flex-1 flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <div className="p-1.5 bg-indigo-500/10 rounded text-indigo-500">
                    <Code className="w-4 h-4" />
                  </div>
                  <h4 className="font-bold text-sm leading-none">{proj.title}</h4>
                </div>
                <p className="text-xs opacity-75 mt-3 leading-relaxed">
                  {proj.description}
                </p>
              </div>

              {/* Tech stack */}
              {proj.techStack && (
                <div className="flex flex-wrap gap-1.5 mt-1">
                  {proj.techStack.map((tech, tIdx) => (
                    <span
                      key={tIdx}
                      className="text-[9px] font-bold px-2 py-0.5 rounded bg-neutral-200/80 dark:bg-neutral-800/80 border border-neutral-300/40 dark:border-neutral-700/40 opacity-80"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Project Card Action Footer */}
            <div className="px-4 py-2.5 bg-neutral-200/40 dark:bg-neutral-900/40 border-t border-neutral-200/20 dark:border-neutral-800/20 flex justify-between items-center text-xs font-semibold">
              <a
                href={proj.github}
                target="_blank"
                rel="noreferrer"
                className="hover:text-indigo-500 transition-colors flex items-center gap-1 opacity-80 hover:opacity-100"
              >
                <GithubIcon className="w-3.5 h-3.5" />
                <span>Source</span>
              </a>
              <a
                href={proj.link}
                target="_blank"
                rel="noreferrer"
                className="hover:text-indigo-500 transition-colors flex items-center gap-1 opacity-80 hover:opacity-100 text-indigo-600 dark:text-indigo-400"
              >
                <span>Live Demo</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
export default ProjectsSection;
