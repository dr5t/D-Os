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

export const APPS_REGISTRY: Partial<Record<AppID, AppMetadata>> = {
  finder: {
    id: "finder",
    name: "Finder",
    defaultWidth: 920, 
    defaultHeight: 640, 
    minWidth: 760,
    minHeight: 520,
    resizable: true,
    hideTitleBar: true
  },
  "developer-workspace": {
    id: "developer-workspace",
    name: "Developer Workspace",
    defaultWidth: 1180,
    defaultHeight: 760,
    minWidth: 1000,
    minHeight: 680,
    resizable: true
  },
  "resume": {
    id: "resume",
    name: "Resume.pdf",
    defaultWidth: 900,
    defaultHeight: 650,
    minWidth: 700,
    minHeight: 500,
    resizable: true
  },
  "preview": {
    id: "preview",
    name: "Preview",
    defaultWidth: 950,
    defaultHeight: 700,
    minWidth: 750,
    minHeight: 550,
    resizable: true,
    hideTitleBar: true
  },
  "about-me": {
    id: "about-me",
    name: "AboutMe.md",
    defaultWidth: 900,
    defaultHeight: 650,
    minWidth: 700,
    minHeight: 500,
    resizable: true
  },
  "achievements": {
    id: "achievements",
    name: "Achievements",
    defaultWidth: 900,
    defaultHeight: 650,
    minWidth: 700,
    minHeight: 500,
    resizable: true
  },
  "certificates": {
    id: "certificates",
    name: "Certificates.album",
    defaultWidth: 1080,
    defaultHeight: 720,
    minWidth: 800,
    minHeight: 600,
    resizable: true
  },
  "start-here": {
    id: "start-here",
    name: "Start Here",
    defaultWidth: 700,
    defaultHeight: 500,
    minWidth: 500,
    minHeight: 400,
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
    defaultWidth: 820,
    defaultHeight: 620,
    minWidth: 600,
    minHeight: 500,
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
    defaultWidth: 980,
    defaultHeight: 720,
    minWidth: 900,
    minHeight: 650,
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
    minWidth: 700,
    minHeight: 500,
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
  },
  photos: {
    id: "photos",
    name: "Photos",
    defaultWidth: 1080,
    defaultHeight: 720,
    minWidth: 800,
    minHeight: 600,
    resizable: true
  },
  "portfolio-os": {
    id: "portfolio-os",
    name: "PortfolioOS.app",
    defaultWidth: 950,
    defaultHeight: 680,
    minWidth: 750,
    minHeight: 500,
    resizable: true
  },
  "vibe-social": {
    id: "vibe-social",
    name: "Vibe Social.app",
    defaultWidth: 950,
    defaultHeight: 680,
    minWidth: 750,
    minHeight: 500,
    resizable: true
  },
  "vaultx": {
    id: "vaultx",
    name: "VaultX.app",
    defaultWidth: 950,
    defaultHeight: 680,
    minWidth: 750,
    minHeight: 500,
    resizable: true
  },
  "hospital-command": {
    id: "hospital-command",
    name: "Hospital Command.app",
    defaultWidth: 950,
    defaultHeight: 680,
    minWidth: 750,
    minHeight: 500,
    resizable: true
  },
  "food-aid": {
    id: "food-aid",
    name: "Food Aid.app",
    defaultWidth: 950,
    defaultHeight: 680,
    minWidth: 750,
    minHeight: 500,
    resizable: true
  },
  "digital-time-capsule": {
    id: "digital-time-capsule",
    name: "Digital Time Capsule.app",
    defaultWidth: 950,
    defaultHeight: 680,
    minWidth: 750,
    minHeight: 500,
    resizable: true
  }
};
