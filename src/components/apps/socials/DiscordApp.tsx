"use client";

import React, { useState } from "react";
import { SOCIALS } from "@/data/portfolio-data";
import { MessageSquare, Users, UserPlus, Compass, ExternalLink, ShieldCheck } from "lucide-react";

export const DiscordApp: React.FC = () => {
  const servers = [
    { name: "Google Developer Group", members: "12,400 members", active: true },
    { name: "AWS Cloud Builders Group", members: "8,950 members", active: true },
    { name: "Uttaranchal University IT-Club", members: "450 members", active: false },
    { name: "BGMI Esports India Hub", members: "45,000 members", active: false }
  ];

  return (
    <div className="w-full h-full flex text-neutral-800 dark:text-neutral-200 text-xs select-none bg-[#36393f] text-neutral-200 font-sans">
      
      {/* Discord Server Sidebar Left */}
      <div className="w-16 bg-[#202225] flex flex-col items-center py-3 gap-2 shrink-0 select-none">
        {/* Home icon */}
        <div className="w-10 h-10 rounded-full bg-[#5865f2] text-white flex items-center justify-center cursor-pointer hover:rounded-2xl transition-all duration-200" title="Dr-D Home">
          <MessageSquare className="w-5 h-5 fill-current" />
        </div>
        
        <div className="w-8 h-[2px] bg-[#36393f] my-1" />

        {/* Mock server circles */}
        {servers.map((srv, idx) => (
          <div
            key={idx}
            className="w-10 h-10 rounded-full bg-[#2f3136] hover:bg-[#5865f2] hover:text-white text-neutral-400 flex items-center justify-center font-bold text-xs cursor-pointer hover:rounded-2xl transition-all duration-200 relative group"
            title={srv.name}
          >
            <span>{srv.name[0]}</span>
            {srv.active && (
              <span className="absolute -left-1.5 w-1.5 h-4 bg-white rounded-r-lg group-hover:h-6 transition-all" />
            )}
          </div>
        ))}
      </div>

      {/* Channels pane middle */}
      <div className="w-48 bg-[#2f3136] flex flex-col justify-between shrink-0 select-none">
        <div className="flex flex-col">
          {/* Header server name */}
          <div className="h-12 border-b border-[#202225] flex items-center px-4 font-bold tracking-tight text-white justify-between shadow-sm">
            <span>Dr-D Workspace</span>
            <ShieldCheck className="w-4 h-4 text-[#5865f2]" />
          </div>

          <div className="p-3 flex flex-col gap-1.5 mt-2">
            <div className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider px-2 mb-1">
              Text Channels
            </div>
            {[
              { label: "welcome-info" },
              { label: "skills-showcase" },
              { label: "projects-collab" },
              { label: "general-chat" },
            ].map((chan) => (
              <div
                key={chan.label}
                className="px-2.5 py-1.5 rounded bg-transparent hover:bg-[#34363c] cursor-pointer text-neutral-400 hover:text-neutral-200 flex items-center gap-1.5 font-semibold"
              >
                <span className="text-sm opacity-55">#</span>
                <span>{chan.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* User tag panel bottom */}
        <div className="h-13 bg-[#292b2f] flex items-center px-3 justify-between">
          <div className="flex items-center gap-2 overflow-hidden">
            <div className="w-8 h-8 rounded-full bg-[#5865f2] flex items-center justify-center font-bold text-xs text-white shrink-0">
              D
            </div>
            <div className="overflow-hidden leading-tight">
              <div className="font-bold text-white text-[11px] truncate">dr.5_t</div>
              <div className="text-[9px] text-neutral-400 font-medium">#0000</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main chat details pane right */}
      <div className="flex-1 bg-[#36393f] flex flex-col justify-between overflow-y-auto p-6 select-text text-neutral-300">
        <div className="flex flex-col gap-6 max-w-md">
          <div className="flex flex-col gap-2">
            <h3 className="text-xl font-bold text-white flex items-center gap-2 select-none">
              <span>Welcome to dr.5_t community</span>
            </h3>
            <p className="text-xs leading-relaxed opacity-85">
              This is Shaurya's official Discord workspace. Connect here to talk about web development, AI integration, and esports collaborations.
            </p>
          </div>

          {/* Communities metrics cards */}
          <div className="flex flex-col gap-3.5">
            <h4 className="text-[10px] uppercase font-bold text-neutral-400 select-none">Connected Communities</h4>
            <div className="flex flex-col gap-2.5 select-none">
              {servers.map((srv, idx) => (
                <div
                  key={idx}
                  className="p-3 bg-[#2f3136] border border-[#202225]/40 rounded-xl flex items-center justify-between"
                >
                  <div>
                    <h5 className="font-bold text-xs text-white">{srv.name}</h5>
                    <p className="text-[9px] text-neutral-400 mt-0.5">{srv.members}</p>
                  </div>
                  <Users className="w-4 h-4 text-neutral-500" />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Action Connect Button */}
        <div className="pt-4 border-t border-[#2f3136] select-none">
          <a
            href={SOCIALS.discord}
            target="_blank"
            rel="noreferrer"
            className="py-2 px-4 bg-[#5865f2] hover:bg-[#4752c4] text-white font-bold rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer max-w-xs"
          >
            <span>Launch Discord Invite</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

    </div>
  );
};
export default DiscordApp;
