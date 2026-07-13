import { AppID } from "@/types";

export interface AppMetadata {
  id: AppID;
  name: string;
  defaultWidth: number;
  defaultHeight: number;
  minWidth: number;
  minHeight: number;
  resizable: boolean;
  hideTitleBar?: boolean;
}

export const APPS_REGISTRY: Record<AppID, AppMetadata> = {
  finder: {
    id: "finder",
    name: "Finder",
    defaultWidth: 1300, 
    defaultHeight: 800, 
    minWidth: 1100,
    minHeight: 600,
    resizable: true,
    hideTitleBar: true
  },
  projects: {
    id: "projects",
    name: "Projects",
    defaultWidth: 900,
    defaultHeight: 580,
    minWidth: 700,
    minHeight: 450,
    resizable: true
  },
  photos: {
    id: "photos",
    name: "Photos",
    defaultWidth: 800,
    defaultHeight: 500,
    minWidth: 500,
    minHeight: 350,
    resizable: true
  },
  terminal: {
    id: "terminal",
    name: "Terminal",
    defaultWidth: 650,
    defaultHeight: 420,
    minWidth: 400,
    minHeight: 300,
    resizable: true
  },
  safari: {
    id: "safari",
    name: "Safari",
    defaultWidth: 950,
    defaultHeight: 600,
    minWidth: 700,
    minHeight: 450,
    resizable: true
  },
  mail: {
    id: "mail",
    name: "Mail",
    defaultWidth: 800,
    defaultHeight: 500,
    minWidth: 600,
    minHeight: 400,
    resizable: true
  },
  calendar: {
    id: "calendar",
    name: "Calendar",
    defaultWidth: 800,
    defaultHeight: 550,
    minWidth: 600,
    minHeight: 400,
    resizable: true
  },
  contacts: {
    id: "contacts",
    name: "Contacts",
    defaultWidth: 450,
    defaultHeight: 520,
    minWidth: 350,
    minHeight: 400,
    resizable: true
  },
  github: {
    id: "github",
    name: "GitHub",
    defaultWidth: 850,
    defaultHeight: 550,
    minWidth: 600,
    minHeight: 400,
    resizable: true
  },
  linkedin: {
    id: "linkedin",
    name: "LinkedIn",
    defaultWidth: 850,
    defaultHeight: 580,
    minWidth: 600,
    minHeight: 400,
    resizable: true
  },
  instagram: {
    id: "instagram",
    name: "Instagram",
    defaultWidth: 400,
    defaultHeight: 600,
    minWidth: 320,
    minHeight: 450,
    resizable: true
  },
  discord: {
    id: "discord",
    name: "Discord",
    defaultWidth: 900,
    defaultHeight: 550,
    minWidth: 700,
    minHeight: 450,
    resizable: true
  },
  twitter: {
    id: "twitter",
    name: "X / Twitter",
    defaultWidth: 550,
    defaultHeight: 600,
    minWidth: 400,
    minHeight: 450,
    resizable: true
  },
  settings: {
    id: "settings",
    name: "Settings",
    defaultWidth: 800,
    defaultHeight: 540,
    minWidth: 650,
    minHeight: 450,
    resizable: true
  },
  spotify: {
    id: "spotify",
    name: "Spotify",
    defaultWidth: 900,
    defaultHeight: 600,
    minWidth: 750,
    minHeight: 450,
    resizable: true
  },
  trash: {
    id: "trash",
    name: "Trash",
    defaultWidth: 800,
    defaultHeight: 500,
    minWidth: 500,
    minHeight: 350,
    resizable: true
  },
  journey: {
    id: "journey",
    name: "Journey",
    defaultWidth: 900,
    defaultHeight: 650,
    minWidth: 600,
    minHeight: 450,
    resizable: true,
    hideTitleBar: true
  },
  about: {
    id: "about",
    name: "About This Mac",
    defaultWidth: 350,
    defaultHeight: 380,
    minWidth: 350,
    minHeight: 380,
    resizable: false,
    hideTitleBar: true
  }
};
