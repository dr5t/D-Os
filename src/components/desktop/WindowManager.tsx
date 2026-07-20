"use client";

import React from "react";
import { useWorkspaceStore } from "@/stores/workspace-store";
import { Window } from "./Window";
import { AnimatePresence } from "framer-motion";
import { FinderApp } from "../apps/finder/FinderApp";
import { ProjectsApp } from "../apps/projects/ProjectsApp";
import { PhotosApp } from "../apps/photos/PhotosApp";
import { TerminalApp } from "../apps/terminal/TerminalApp";
import { SafariApp } from "../apps/safari/SafariApp";
import { MailApp } from "../apps/mail/MailApp";
import { CalendarApp } from "../apps/calendar/CalendarApp";
import { ContactsApp } from "../apps/contacts/ContactsApp";
import { SettingsApp } from "../apps/settings/SettingsApp";
import { TrashApp } from "../apps/trash/TrashApp";
import { JourneyApp } from "../apps/journey/JourneyApp";
import { GitHubApp } from "../apps/socials/GitHubApp";
import { LinkedInApp } from "../apps/socials/LinkedInApp";
import { InstagramApp } from "../apps/socials/InstagramApp";
import { DiscordApp } from "../apps/socials/DiscordApp";
import { XTwitterApp } from "../apps/socials/XTwitterApp";
import { SpotifyApp } from "../apps/spotify/SpotifyApp";
import { AboutThisMacApp } from "../apps/about/AboutThisMacApp";
import { DeveloperWorkspaceApp } from "../apps/developer-workspace/DeveloperWorkspaceApp";
import { StartHereApp } from "../apps/start-here/StartHereApp";
import { AboutMeApp } from "../apps/about-me/AboutMeApp";
import { AchievementsApp } from "../apps/achievements/AchievementsApp";
import { CertificatesApp } from "../apps/certificates/CertificatesApp";
import { ExperienceApp } from "../apps/experience/ExperienceApp";
import { PreviewApp } from "../apps/preview/PreviewApp";
export const WindowManager: React.FC = () => {
  const windows = useWorkspaceStore((state) => state.windows);

  const renderAppContent = (id: string) => {
    switch (id) {
      case "finder":
        return <FinderApp />;
      case "developer-workspace":
        return <DeveloperWorkspaceApp />;
      case "start-here":
        return <StartHereApp />;
      case "about-me":
        return <AboutMeApp />;
      case "achievements":
        return <AchievementsApp />;
      case "certificates":
        return <CertificatesApp />;
      case "experience":
        return <ExperienceApp />;
      case "preview":
        return <PreviewApp />;
      case "projects":
        return <ProjectsApp />;
      case "photos":
        return <PhotosApp />;
      case "terminal":
        return <TerminalApp />;
      case "safari":
        return <SafariApp />;
      case "mail":
        return <MailApp />;
      case "calendar":
        return <CalendarApp />;
      case "contacts":
        return <ContactsApp />;
      case "settings":
        return <SettingsApp />;
      case "github":
        return <GitHubApp />;
      case "linkedin":
        return <LinkedInApp />;
      case "instagram":
        return <InstagramApp />;
      case "discord":
        return <DiscordApp />;
      case "twitter":
        return <XTwitterApp />;
      case "spotify":
        return <SpotifyApp />;
      case "trash":
        return <TrashApp />;
      case "journey":
        return <JourneyApp />;
      case "about":
        return <AboutThisMacApp />;
      default:
        return <div className="p-4">App not found</div>;
    }
  };

  const openWindows = windows.filter((win) => win.isOpen && !win.isMinimized);
  const missionControlOpen = useWorkspaceStore((state) => state.missionControlOpen);

  const viewportWidth = typeof window !== "undefined" ? window.innerWidth : 1200;
  const viewportHeight = typeof window !== "undefined" ? window.innerHeight : 800;

  const getMissionControlLayout = () => {
    if (!missionControlOpen || openWindows.length === 0) return {};
    
    const count = openWindows.length;
    const cols = Math.ceil(Math.sqrt(count));
    const rows = Math.ceil(count / cols);
    
    const padding = 60;
    const gap = 40;
    const availableWidth = viewportWidth - (padding * 2);
    const availableHeight = viewportHeight - (padding * 2) - 80; // leave room for dock
    
    const cellWidth = (availableWidth - (gap * (cols - 1))) / cols;
    const cellHeight = (availableHeight - (gap * (rows - 1))) / rows;
    
    const layout: Record<string, { x: number; y: number; scale: number }> = {};
    
    openWindows.forEach((win, i) => {
      const r = Math.floor(i / cols);
      const c = i % cols;
      
      const targetX = padding + c * (cellWidth + gap);
      const targetY = padding + r * (cellHeight + gap);
      
      // Calculate scale to fit within cell
      const winWidth = win.isMaximized ? viewportWidth : win.size.width;
      const winHeight = win.isMaximized ? (viewportHeight - 100) : win.size.height;
      
      const scaleX = cellWidth / winWidth;
      const scaleY = cellHeight / winHeight;
      const scale = Math.min(scaleX, scaleY, 0.8); // max scale 0.8 in MC
      
      // Center the scaled window in the cell
      const scaledWidth = winWidth * scale;
      const scaledHeight = winHeight * scale;
      
      const centerX = targetX + (cellWidth - scaledWidth) / 2;
      const centerY = targetY + (cellHeight - scaledHeight) / 2;
      
      layout[win.id] = {
        x: centerX,
        y: centerY,
        scale
      };
    });
    
    return layout;
  };

  const mcLayout = getMissionControlLayout();

  return (
    <div className="absolute inset-0 pointer-events-none z-10 select-none">
      <div className="relative w-full h-full pointer-events-none">
        <AnimatePresence>
          {openWindows.map((win) => (
            <Window 
              key={win.id} 
              id={win.id} 
              title={win.title}
              mcTransform={mcLayout[win.id]}
            >
              {renderAppContent(win.id)}
            </Window>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};
