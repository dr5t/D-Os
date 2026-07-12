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
import { GitHubApp } from "../apps/socials/GitHubApp";
import { LinkedInApp } from "../apps/socials/LinkedInApp";
import { InstagramApp } from "../apps/socials/InstagramApp";
import { DiscordApp } from "../apps/socials/DiscordApp";
import { XTwitterApp } from "../apps/socials/XTwitterApp";
import { SpotifyApp } from "../apps/spotify/SpotifyApp";

export const WindowManager: React.FC = () => {
  const windows = useWorkspaceStore((state) => state.windows);

  const renderAppContent = (id: string) => {
    switch (id) {
      case "finder":
        return <FinderApp />;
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
      default:
        return <div className="p-4">App not found</div>;
    }
  };

  const openWindows = windows.filter((win) => win.isOpen);

  return (
    <div className="absolute inset-0 pointer-events-none z-10 select-none">
      <div className="relative w-full h-full pointer-events-auto">
        <AnimatePresence>
          {openWindows.map((win) => (
            <Window key={win.id} id={win.id} title={win.title}>
              {renderAppContent(win.id)}
            </Window>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};
