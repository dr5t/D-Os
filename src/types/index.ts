export type AppID =
  | "finder"
  | "terminal"
  | "safari"
  | "mail"
  | "calendar"
  | "contacts"
  | "github"
  | "linkedin"
  | "instagram"
  | "discord"
  | "twitter"
  | "settings"
  | "spotify"
  | "trash"
  | "about"
  | "journey"
  | "developer-workspace"
  | "resume"
  | "preview"
  | "photos"
  | "projects"
  | "about-me"
  | "achievements"
  | "certificates"
  | "start-here"
  | "portfolio-os"
  | "vibe-social"
  | "vaultx"
  | "hospital-command"
  | "food-aid"
  | "experience"
  | "digital-time-capsule";

export interface WindowPosition {
  x: number;
  y: number;
}

export interface WindowSize {
  width: number;
  height: number;
}

export interface AppWindow {
  id: AppID;
  title: string;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  position: WindowPosition;
  size: WindowSize;
  zIndex: number;
  animationSource?: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
}

export type FinderSection =
  | "recents"
  | "desktop"
  | "downloads"
  | "start-here"
  | "about-me"
  | "journey"
  | "experience"
  | "developer-workspace"
  | "achievements"
  | "certificates"
  | "resume"
  | "contact"
  | "how-i-built-this"
  | "photos"
  | "projects"
  | "education"
  | "about"
  | "skills"
  | "apps"
  | "experience";

export interface PortfolioProject {
  title: string;
  description: string;
  image: string;
  link: string;
  techStack?: string[];
  github?: string;
  isFeatured?: boolean;
  featured?: boolean;
  details?: string;
  
  // Case Study Fields
  businessGoal?: string;
  userProblem?: string;
  strategy?: string;
  implementation?: string;
  obstacles?: string;

  overview?: string;
  problem?: string;
  research?: string;
  solution?: string;
  challenges?: string;
  results?: string;
  lessonsLearned?: string;
  impact?: string;
  screenshots?: string[];
  
  // Architecture Diagram Nodes
  architecture?: {
    frontend?: string[];
    backend?: string[];
    database?: string[];
    infrastructure?: string[];
    externalAPIs?: string[];
    deployment?: string[];
  };
}

export interface SkillItem {
  skill_name: string;
  image: string;
  width: number;
  height: number;
  level?: number; // percentage out of 100
}

export interface ExperienceItem {
  title: string;
  company: string;
  date: string;
  description: string;
  icon: string;
  techStack?: string[];
  impactMetrics?: string[];
}

export interface AmbassadorRole {
  title: string;
  company: string;
  icon: string;
  description: string;
  date?: string;
}

export interface InternshipItem {
  title: string;
  company: string;
  icon: string;
  description: string;
  date?: string;
}

export interface SystemNotification {
  id: string;
  title: string;
  message: string;
  timestamp: string; // use string serialization for compatibility
  appId?: AppID;
}
