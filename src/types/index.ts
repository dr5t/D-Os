export type AppID =
  | "finder"
  | "projects"
  | "photos"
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
  | "journey";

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
  | "apps"
  | "about"
  | "education"
  | "experience"
  | "skills"
  | "projects"
  | "photos"
  | "resume"
  | "achievements"
  | "contact"
  | "github"
  | "linkedin"
  | "instagram"
  | "discord"
  | "twitter";

export interface PortfolioProject {
  title: string;
  description: string;
  image: string;
  link: string;
  techStack?: string[];
  github?: string;
  isFeatured?: boolean;
  
  // Case Study Fields
  businessGoal?: string;
  userProblem?: string;
  strategy?: string;
  implementation?: string;
  obstacles?: string;
  results?: string;
  
  // Architecture Diagram Nodes
  architecture?: {
    frontend?: string[];
    backend?: string[];
    database?: string[];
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
