"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useWorkspaceStore } from "@/stores/workspace-store";
import { playSound } from "@/utils/audio";
import {
  Award,
  ChevronLeft,
  ChevronRight,
  Code,
  Folder,
  Grid,
  Image as ImageIcon,
  Briefcase,
  Link as LinkIcon,
  List,
  Mail,
  Search,
  User,
  X,
  Minus,
  Maximize2,
  HardDrive,
  Clock,
  Columns,
  LayoutGrid,
  Sparkles,
  GraduationCap,
  FileText,
  Star,
  Smartphone,
  FlaskConical,
  Archive,
  FileCode2,
  Trophy,
} from "lucide-react";
import {
  AMBASSADOR_ROLES,
  EXPERIENCE,
  INTERNSHIPS,
  PERSONAL_INFO,
  PROJECTS,
  SOCIALS,
} from "@/data/portfolio-data";

/* ─── Types ─────────────────────────────────────────────────── */

type PreviewItemType = "standard" | "case-study" | "profile" | "timeline" | "achievement";

type PreviewItem = {
  id: string;
  type?: PreviewItemType;
  title: string;
  subtitle: string;
  image: string;
  imageStyle?: React.CSSProperties;
  kicker: string;
  description: string;
  meta?: string;
  bullets?: string[];
  actions?: { label: string; href?: string; onClick?: () => void; download?: string | boolean }[];
  
  // For deep case studies / rich content
  content?: {
    overview?: string;
    problem?: string;
    research?: string;
    solution?: string;
    architecture?: {
      frontend?: string[];
      backend?: string[];
      database?: string[];
      infrastructure?: string[];
    };
    techStack?: string[];
    challenges?: string;
    results?: string;
    lessonsLearned?: string;
    impact?: string;
    screenshots?: string[];
    github?: string;
    liveUrl?: string;
  };
};

interface VirtualFile {
  id: string;
  name: string;
  kind: "Folder" | "Document" | "Application" | "Image" | "Contact" | "PDF" | "Web Link" | "Certificate" | "Markdown" | "Timeline" | "Achievement" | "Resume";
  size?: string;
  dateModified?: string;
  dateCreated?: string;
  iconUrl?: string;
  previewData: PreviewItem;
}

/* ─── Sidebar Config ────────────────────────────────────────── */

const SIDEBAR_FAVORITES = [
  { id: "recents", label: "Recents", icon: Clock },
  { id: "desktop", label: "Desktop", icon: Folder },
  { id: "downloads", label: "Downloads", icon: Folder },
] as const;

const SIDEBAR_PORTFOLIO = [
  { id: "start-here", label: "⭐ Start Here", icon: Sparkles },
  { id: "about", label: "About Me", icon: User },
  { id: "journey", label: "My Journey", icon: GraduationCap },
  { id: "experience", label: "Experience", icon: Briefcase },
  { id: "developer-workspace", label: "Developer Workspace", icon: Code },
  { id: "achievements", label: "Achievements", icon: Award },
  { id: "certificates", label: "Certificates", icon: FileText },
  { id: "resume", label: "Resume", icon: FileText },
  { id: "contact", label: "Contact", icon: Mail },
  { id: "how-i-built-this", label: "How I Built This", icon: HardDrive },
] as const;

/* ─── Helpers ───────────────────────────────────────────────── */

const fallbackImage = "/wallpaper.png";

const imageForCompany = (company: string) => {
  const key = company.toLowerCase();
  if (key.includes("google")) return "https://img.icons8.com/color/512/google-logo.png";
  if (key.includes("microsoft")) return "https://img.icons8.com/color/512/microsoft.png";
  if (key.includes("paytm")) return "https://img.icons8.com/color/512/paytm.png";
  if (key.includes("aws")) return "https://img.icons8.com/color/512/amazon-web-services.png";
  if (key.includes("bgmi")) return "https://img.icons8.com/color/512/controller.png";
  if (key.includes("oneplus")) return "https://img.icons8.com/color/512/smartphone.png";
  return "https://img.icons8.com/color/512/code.png";
};



/* ─── Native macOS File Icon Component ──────────────────────── */

const FileIcon: React.FC<{
  kind: string;
  name: string;
  iconUrl?: string;
  size?: "sm" | "md" | "lg" | "xl";
}> = ({ kind, name, iconUrl, size = "md" }) => {
  const dims = { sm: "w-4 h-4", md: "w-8 h-8", lg: "w-16 h-16", xl: "w-24 h-24" }[size];
  const iconDims = { sm: "w-3 h-3", md: "w-6 h-6", lg: "w-12 h-12", xl: "w-20 h-20" }[size];
  const innerIcon = { sm: "w-1.5 h-1.5", md: "w-3 h-3", lg: "w-6 h-6", xl: "w-8 h-8" }[size];

  if (kind === "Certificate" && iconUrl) {
    return (
      <div className={`${dims} flex items-center justify-center shrink-0`}>
        <div className={`${iconDims} bg-[#fdfdfd] relative rounded-sm border border-neutral-300 dark:border-neutral-600 shadow-md flex flex-col overflow-hidden`}>
          {/* Certificate header ribbon */}
          <div className="w-full h-[15%] bg-blue-600/10 border-b border-blue-600/20" />
          <div className="flex-1 p-[10%] flex items-center justify-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={iconUrl} alt={name} className="w-full h-full object-contain drop-shadow-sm opacity-90" />
          </div>
          {/* Gold seal */}
          <div className="absolute bottom-[5%] right-[5%] w-[15%] h-[15%] rounded-full bg-yellow-400 border border-yellow-500 shadow-sm" />
        </div>
      </div>
    );
  }

  // Application icon — squircles with image if provided, else generic code
  if (kind === "Application") {
    const r = size === "sm" ? 3 : size === "md" ? 6 : size === "lg" ? 14 : 18;
    if (iconUrl) {
      return (
        <div className={`${dims} flex items-center justify-center shrink-0`}>
          <div
            className={`${iconDims} flex items-center justify-center shadow-md bg-white overflow-hidden`}
            style={{ borderRadius: r }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={iconUrl} alt={name} className="w-full h-full object-cover" />
          </div>
        </div>
      );
    }
    return (
      <div className={`${dims} flex items-center justify-center shrink-0`}>
        <div
          className={`${iconDims} flex items-center justify-center shadow-md`}
          style={{
            borderRadius: r,
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          }}
        >
          <Code className={`${innerIcon} text-white`} />
        </div>
      </div>
    );
  }

  if (iconUrl) {
    return (
      <div className={`${dims} flex items-center justify-center shrink-0`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={iconUrl} alt={name} className={`${iconDims} object-contain drop-shadow-sm`} />
      </div>
    );
  }

  // Native macOS blue folder (with Smart Folder embossing)
  if (kind === "Folder") {
    let EmbossIcon = null;
    if (name.includes("Featured") || name.includes("Start Here")) EmbossIcon = Star;
    else if (name.includes("Mobile")) EmbossIcon = Smartphone;
    else if (name.includes("Research")) EmbossIcon = FlaskConical;
    else if (name.includes("Archive")) EmbossIcon = Archive;
    else if (name.includes("Developer Workspace")) EmbossIcon = FileCode2;
    else if (name.includes("Achievements")) EmbossIcon = Trophy;
    else if (name.includes("Certificates")) EmbossIcon = GraduationCap;
    else if (name.includes("Experience")) EmbossIcon = Briefcase;
    
    return (
      <div className={`${dims} flex items-center justify-center shrink-0 drop-shadow-[0_4px_6px_rgba(0,0,0,0.15)] transition-transform relative`}>
        <svg viewBox="0 0 64 56" className={iconDims}>
          {/* Tab */}
          <path d="M4 8 L4 4 Q4 0 8 0 L22 0 Q26 0 28 4 L30 8" fill="#5AC8FA" />
          {/* Body */}
          <rect x="0" y="8" width="64" height="44" rx="6" fill="url(#folderGrad)" />
          {/* Front face */}
          <rect x="0" y="20" width="64" height="32" rx="5" fill="url(#folderFront)" />
          {/* Lip highlight */}
          <path d="M0 20 Q0 20 64 20" stroke="rgba(255,255,255,0.4)" strokeWidth="1" />
          <defs>
            <linearGradient id="folderGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#6DD5FA" />
              <stop offset="100%" stopColor="#2196F3" />
            </linearGradient>
            <linearGradient id="folderFront" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#42A5F5" />
              <stop offset="100%" stopColor="#1E88E5" />
            </linearGradient>
          </defs>
        </svg>
        {EmbossIcon && (
          <div className="absolute inset-0 flex items-center justify-center pt-2">
            <EmbossIcon className={`${innerIcon} text-blue-900/40 dark:text-blue-950/40`} strokeWidth={3} />
          </div>
        )}
      </div>
    );
  }

  if (kind === "Resume" || kind === "PDF") {
    return (
      <div className={`${dims} flex items-center justify-center shrink-0`}>
        <div className={`${iconDims} relative drop-shadow-sm bg-white dark:bg-neutral-100`}>
          <svg viewBox="0 0 44 56" className="w-full h-full drop-shadow-sm">
            {/* Base paper */}
            <path d="M0 4 Q0 0 4 0 L30 0 L44 14 L44 52 Q44 56 40 56 L4 56 Q0 56 0 52 Z" fill="#FFFFFF" stroke="#CCCCCC" strokeWidth="1" />
            {/* Folded corner */}
            <path d="M30 0 L30 10 Q30 14 34 14 L44 14" fill="#F0F0F0" stroke="#CCCCCC" strokeWidth="0.5" />
            
            {/* Realistic Resume Content Preview */}
            {/* Header Block (Name & Contact) */}
            <rect x="6" y="8" width="14" height="2" fill="#333333" />
            <rect x="6" y="12" width="20" height="1" fill="#888888" />
            
            {/* Experience Section */}
            <rect x="6" y="18" width="10" height="1.5" fill="#444444" />
            <rect x="6" y="21" width="32" height="1" fill="#DDDDDD" />
            
            {/* Job 1 */}
            <rect x="6" y="24" width="18" height="1.5" fill="#666666" />
            <rect x="32" y="24" width="6" height="1.2" fill="#AAAAAA" />
            <rect x="6" y="27" width="30" height="1" fill="#BBBBBB" />
            <rect x="6" y="29.5" width="28" height="1" fill="#BBBBBB" />
            <rect x="6" y="32" width="26" height="1" fill="#BBBBBB" />
            
            {/* Job 2 */}
            <rect x="6" y="37" width="16" height="1.5" fill="#666666" />
            <rect x="32" y="37" width="6" height="1.2" fill="#AAAAAA" />
            <rect x="6" y="40" width="30" height="1" fill="#BBBBBB" />
            <rect x="6" y="42.5" width="28" height="1" fill="#BBBBBB" />
            
            {/* Education Section */}
            <rect x="6" y="47" width="10" height="1.5" fill="#444444" />
            <rect x="6" y="50" width="32" height="1" fill="#DDDDDD" />
            <rect x="6" y="52" width="18" height="1.5" fill="#666666" />
          </svg>
        </div>
      </div>
    );
  }

  if (kind === "Achievement") {
    return (
      <div className={`${dims} flex items-center justify-center shrink-0`}>
        <div className={`${iconDims} flex items-center justify-center rounded-full bg-gradient-to-br from-yellow-300 to-amber-500 shadow-sm border border-yellow-400/50`}>
          <Award className={`${innerIcon} text-white drop-shadow-sm`} />
        </div>
      </div>
    );
  }

  if (kind === "Markdown") {
    return (
      <div className={`${dims} flex items-center justify-center shrink-0`}>
        <div className={`${iconDims} relative drop-shadow-sm`}>
          <svg viewBox="0 0 44 56" className="w-full h-full">
            <path d="M0 4 Q0 0 4 0 L30 0 L44 14 L44 52 Q44 56 40 56 L4 56 Q0 56 0 52 Z" fill="#FAFAFA" stroke="#D4D4D4" strokeWidth="1" />
            <path d="M30 0 L30 10 Q30 14 34 14 L44 14" fill="#EAEAEA" stroke="#D4D4D4" strokeWidth="0.5" />
            {/* Markdown logo 'M' and arrow down */}
            <path d="M10 34 L10 22 L14.5 27 L19 22 L19 34 M24 22 L24 29 L21 29 L26.5 35 L32 29 L29 29 L29 22 Z" fill="#555" strokeWidth="0" />
          </svg>
        </div>
      </div>
    );
  }

  if (kind === "Timeline") {
    return (
      <div className={`${dims} flex items-center justify-center shrink-0`}>
        <div className={`${iconDims} relative drop-shadow-sm bg-[#fafafa]`}>
          <svg viewBox="0 0 44 56" className="w-full h-full drop-shadow-sm">
            <path d="M0 4 Q0 0 4 0 L30 0 L44 14 L44 52 Q44 56 40 56 L4 56 Q0 56 0 52 Z" fill="#FAFAFA" stroke="#D4D4D4" strokeWidth="1" />
            <path d="M30 0 L30 10 Q30 14 34 14 L44 14" fill="#EAEAEA" stroke="#D4D4D4" strokeWidth="0.5" />
            
            {/* Timeline graphics */}
            <circle cx="12" cy="18" r="3" fill="#3B82F6" />
            <rect x="11.5" y="21" width="1" height="12" fill="#93C5FD" />
            <circle cx="12" cy="36" r="3" fill="#10B981" />
            
            <rect x="18" y="17" width="16" height="2" fill="#666666" />
            <rect x="18" y="20" width="12" height="1.5" fill="#AAAAAA" />
            
            <rect x="18" y="35" width="14" height="2" fill="#666666" />
            <rect x="18" y="38" width="10" height="1.5" fill="#AAAAAA" />
          </svg>
        </div>
      </div>
    );
  }

  if (kind === "Contact") {
    return (
      <div className={`${dims} flex items-center justify-center shrink-0`}>
        <div className={`${iconDims} relative drop-shadow-sm`}>
          <svg viewBox="0 0 44 56" className="w-full h-full drop-shadow-sm">
            <path d="M0 4 Q0 0 4 0 L30 0 L44 14 L44 52 Q44 56 40 56 L4 56 Q0 56 0 52 Z" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1" />
            <path d="M30 0 L30 10 Q30 14 34 14 L44 14" fill="#E2E8F0" stroke="#CBD5E1" strokeWidth="0.5" />
            
            {/* Contact vCard graphics */}
            <circle cx="22" cy="24" r="6" fill="#94A3B8" />
            <path d="M12 40 Q22 30 32 40 L32 44 L12 44 Z" fill="#94A3B8" />
          </svg>
        </div>
      </div>
    );
  }

  if (kind === "Timeline") {
    return (
      <div className={`${dims} flex items-center justify-center shrink-0`}>
        <div className={`${iconDims} relative drop-shadow-sm`}>
          <svg viewBox="0 0 44 56" className="w-full h-full">
            <path d="M0 4 Q0 0 4 0 L30 0 L44 14 L44 52 Q44 56 40 56 L4 56 Q0 56 0 52 Z" fill="#F5F5F5" stroke="#D4D4D4" strokeWidth="1" />
            <path d="M30 0 L30 10 Q30 14 34 14 L44 14" fill="#E0E0E0" stroke="#D4D4D4" strokeWidth="0.5" />
            <circle cx="22" cy="30" r="8" fill="none" stroke="#666" strokeWidth="2" />
            <path d="M22 25 L22 30 L25 33" fill="none" stroke="#666" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </div>
      </div>
    );
  }

  // Contact card
  if (kind === "Contact") {
    return (
      <div className={`${dims} flex items-center justify-center shrink-0`}>
        <div className={`${iconDims} rounded-md bg-gradient-to-b from-[#e3e3e3] to-[#d6d6d6] dark:from-[#3a3a3a] dark:to-[#2e2e2e] border border-black/10 dark:border-white/10 shadow-[0_2px_5px_rgba(0,0,0,0.15)] flex flex-col items-center justify-center relative overflow-hidden`}>
          <div className="absolute top-0 w-full h-1/3 bg-[#d93425] opacity-80" />
          <div className="w-[45%] h-[45%] rounded-full bg-white dark:bg-[#555] border-2 border-[#d93425] flex items-center justify-center z-10 mt-1 shadow-sm">
            <span className="text-[#d93425] dark:text-white font-bold text-[6px]">ST</span>
          </div>
        </div>
      </div>
    );
  }

  // Web Link (.webloc) — compass icon
  if (kind === "Web Link") {
    return (
      <div className={`${dims} flex items-center justify-center shrink-0`}>
        <div
          className={`${iconDims} flex items-center justify-center shadow-sm`}
          style={{
            borderRadius: size === "sm" ? 3 : size === "md" ? 6 : 14,
            background: "linear-gradient(135deg, #00B4DB 0%, #0083B0 100%)",
          }}
        >
          <LinkIcon className={`${innerIcon} text-white`} />
        </div>
      </div>
    );
  }

  // Image
  if (kind === "Image") {
    return (
      <div className={`${dims} flex items-center justify-center shrink-0`}>
        <div className={`${iconDims} rounded-md bg-gradient-to-b from-emerald-400 to-teal-600 flex items-center justify-center shadow-sm`}>
          <ImageIcon className={`${innerIcon} text-white`} />
        </div>
      </div>
    );
  }

  // Document / RTF — white page with text lines
  return (
    <div className={`${dims} flex items-center justify-center shrink-0`}>
      <div className={`${iconDims} relative`}>
        <svg viewBox="0 0 44 56" className="w-full h-full">
          <path d="M0 4 Q0 0 4 0 L30 0 L44 14 L44 52 Q44 56 40 56 L4 56 Q0 56 0 52 Z" fill="#F5F5F5" stroke="#D4D4D4" strokeWidth="1" />
          <path d="M30 0 L30 10 Q30 14 34 14 L44 14" fill="#E0E0E0" stroke="#D4D4D4" strokeWidth="0.5" />
          <line x1="8" y1="22" x2="36" y2="22" stroke="#BDBDBD" strokeWidth="1.5" />
          <line x1="8" y1="28" x2="30" y2="28" stroke="#BDBDBD" strokeWidth="1.5" />
          <line x1="8" y1="34" x2="33" y2="34" stroke="#BDBDBD" strokeWidth="1.5" />
          <line x1="8" y1="40" x2="26" y2="40" stroke="#BDBDBD" strokeWidth="1.5" />
        </svg>
      </div>
    </div>
  );
};

/* ─── Main Component ────────────────────────────────────────── */

export const FinderApp: React.FC = () => {
  const { closeApp, minimizeApp, maximizeApp, focusedWindowId } = useWorkspaceStore();

  // Navigation
  const [currentPath, setCurrentPath] = useState<string[]>(["Shaurya Portfolio"]);
  const [pathHistory, setPathHistory] = useState<string[][]>([["Shaurya Portfolio"]]);
  const [historyIndex, setHistoryIndex] = useState(0);

  // View
  const [viewMode, setViewMode] = useState<"grid" | "list" | "gallery" | "column">("grid");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFileIds, setSelectedFileIds] = useState<string[]>([]);

  const [quickLookOpen, setQuickLookOpen] = useState(false);
  const [selectionBox, setSelectionBox] = useState<{ startX: number, startY: number, width: number, height: number, left: number, top: number } | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);
  const initialSelectionIdsRef = useRef<string[]>([]);
  
  const [renamedFiles, setRenamedFiles] = useState<Record<string, string>>({});
  const [editingFileId, setEditingFileId] = useState<string | null>(null);
  const [editingValue, setEditingValue] = useState("");
  const [contextMenu, setContextMenu] = useState<{ x: number, y: number, fileId: string | null } | null>(null);

  useEffect(() => {
    const hideMenu = () => setContextMenu(null);
    window.addEventListener("click", hideMenu);
    window.addEventListener("contextmenu", hideMenu);
    return () => {
      window.removeEventListener("click", hideMenu);
      window.removeEventListener("contextmenu", hideMenu);
    };
  }, []);

  useEffect(() => {
    const handleGlobalMouseUp = () => {
      if (isDraggingRef.current) {
        isDraggingRef.current = false;
        setSelectionBox(null);
      }
    };
    window.addEventListener("mouseup", handleGlobalMouseUp);
    return () => window.removeEventListener("mouseup", handleGlobalMouseUp);
  }, []);

  const handleGridMouseDown = (e: React.MouseEvent) => {
    if (e.button !== 0) return;
    if ((e.target as HTMLElement).closest('.file-item')) return;
    if (!gridRef.current) return;
    
    const rect = gridRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    isDraggingRef.current = true;
    initialSelectionIdsRef.current = (e.metaKey || e.ctrlKey) ? selectedFileIds : [];
    setSelectionBox({ startX: x, startY: y, width: 0, height: 0, left: x, top: y });
    
    if (!e.metaKey && !e.ctrlKey) {
      setSelectedFileIds([]);
    }
  };

  const handleGridMouseMove = (e: React.MouseEvent) => {
    if (!isDraggingRef.current || !gridRef.current || !selectionBox) return;
    const rect = gridRef.current.getBoundingClientRect();
    const currentX = e.clientX - rect.left;
    const currentY = e.clientY - rect.top;
    
    const left = Math.min(selectionBox.startX, currentX);
    const top = Math.min(selectionBox.startY, currentY);
    const width = Math.abs(currentX - selectionBox.startX);
    const height = Math.abs(currentY - selectionBox.startY);
    
    setSelectionBox(prev => prev ? { ...prev, width, height, left, top } : null);
    
    const items = gridRef.current.querySelectorAll('.file-item');
    const newSelection: string[] = [];
    const selectionRect = {
      left: rect.left + left,
      top: rect.top + top,
      right: rect.left + left + width,
      bottom: rect.top + top + height
    };
    
    items.forEach(item => {
      const itemRect = item.getBoundingClientRect();
      const overlap = !(
        selectionRect.right < itemRect.left || 
        selectionRect.left > itemRect.right || 
        selectionRect.bottom < itemRect.top || 
        selectionRect.top > itemRect.bottom
      );
      if (overlap) {
        const id = item.getAttribute('data-id');
        if (id) newSelection.push(id);
      }
    });
    
    if (e.metaKey || e.ctrlKey) {
      setSelectedFileIds(Array.from(new Set([...initialSelectionIdsRef.current, ...newSelection])));
    } else {
      setSelectedFileIds(newSelection);
    }
  };

  /* ─── Portfolio Data → PreviewItems ─────────────────────── */

  const aboutItem: PreviewItem = {
    id: "about-main",
    title: PERSONAL_INFO.name,
    subtitle: PERSONAL_INFO.subtitle,
    image: "/login-icon.jpeg",
    kicker: "Profile",
    description: PERSONAL_INFO.about.intro,
    meta: PERSONAL_INFO.address,
    bullets: [PERSONAL_INFO.about.goals, PERSONAL_INFO.about.focus, PERSONAL_INFO.about.journey],
    actions: [
      { label: "GitHub", href: SOCIALS.github },
      { label: "LinkedIn", href: SOCIALS.linkedin },
      { label: "Email", href: `mailto:${SOCIALS.email}` },
    ],
  };

  const projectItems: PreviewItem[] = PROJECTS.map((project, i) => ({
    id: `project-${i}`,
    title: project.title,
    subtitle: project.techStack?.join(" · ") ?? "Project",
    image: project.image,
    kicker: "Project",
    description: project.details ?? project.description,
    meta: project.featured ? "Featured" : "Portfolio",
    actions: [
      { label: "Open Project", href: project.link },
      { label: "Source Code", href: project.github },
    ],
    content: {
      overview: project.overview,
      problem: project.problem,
      research: project.research,
      solution: project.solution,
      architecture: project.architecture,
      challenges: project.challenges,
      results: project.results,
      lessonsLearned: project.lessonsLearned,
      impact: project.impact,
      techStack: project.techStack,
      liveUrl: project.link,
      github: project.github
    }
  }));

  const experienceItems: PreviewItem[] = [...INTERNSHIPS, ...EXPERIENCE].map((item, i) => ({
    id: `exp-${i}`,
    title: item.title,
    subtitle: item.company,
    image: item.icon,
    kicker: i < INTERNSHIPS.length ? "Internship" : "Experience",
    description: item.description,
    meta: item.date || "2025",
    bullets: [item.description],
  }));

  const achievementItems: PreviewItem[] = AMBASSADOR_ROLES.map((role, i) => ({
    id: `ach-${i}`,
    title: role.title,
    subtitle: role.company,
    image: role.icon || imageForCompany(role.company),
    kicker: "Achievement",
    description: role.description,
    meta: role.date || "Campus Leadership",
  }));

  const educationItem: PreviewItem = {
    id: "edu-main",
    title: PERSONAL_INFO.education.university,
    subtitle: PERSONAL_INFO.education.degree,
    image: "/certifications/uu-logo.png",
    kicker: "Education",
    description: `${PERSONAL_INFO.education.degree}, focused on software engineering, web development, databases, and modern system architecture.`,
    meta: PERSONAL_INFO.education.timeline,
    bullets: PERSONAL_INFO.education.courses,
  };

  const resumeItem: PreviewItem = {
    id: "resume-main",
    title: "Shaurya_Tiwari_Resume.pdf",
    subtitle: PERSONAL_INFO.subtitle,
    image: "/icons/notes.png",
    kicker: "Resume",
    description: "Professional summary — education, internships, leadership, projects, and contact.",
    meta: "PDF · 123 KB",
    actions: [
      { label: "View Resume", href: "/resume.pdf" },
      { label: "Download", href: "/resume.pdf", download: "Shaurya_Tiwari_Resume.pdf" },
    ],
  };

  /* ─── Virtual Filesystem ────────────────────────────────── */

  const getFilesForPath = useCallback((pathArr: string[]): VirtualFile[] => {
    const p = pathArr.join("/");

    if (p === "Shaurya Portfolio") {
      return [
        { id: "d-start", name: "⭐ Start Here", kind: "Folder", size: "—", dateModified: "Today", previewData: aboutItem },
        { id: "d-about", name: "AboutMe.md", kind: "Markdown", size: "12 KB", dateModified: "Today", previewData: aboutItem },
        { id: "d-journey", name: "Journey.timeline", kind: "Timeline", size: "4 KB", dateModified: "Today", previewData: aboutItem },
        { id: "d-experience", name: "Experience.app", kind: "Application", size: "3 MB", dateModified: "Today", iconUrl: "/icons/contacts.png", previewData: experienceItems[0] },
        { id: "d-dev-workspace", name: "Developer Workspace", kind: "Folder", size: "—", dateModified: "Today", previewData: projectItems[0] },
        { id: "d-achievements", name: "Achievements", kind: "Folder", size: "—", dateModified: "Today", previewData: achievementItems[0] },
        { id: "d-certificates", name: "Certificates.album", kind: "Application", size: "14 MB", dateModified: "Today", iconUrl: "/certifications/uu-logo.png", previewData: educationItem },
        { id: "f-resume", name: "Resume.pdf", kind: "Resume", size: "123 KB", dateModified: "Today", previewData: resumeItem },
        { id: "f-contact", name: "Contact.vcf", kind: "Contact", size: "1 KB", dateModified: "Today", previewData: { id: "contact", title: SOCIALS.email, subtitle: "Contact Card", image: "/icons/mail.png", kicker: "Contact", description: "Professional contact for opportunities and collaboration.", actions: [{ label: "Send Email", href: `mailto:${SOCIALS.email}` }] } },
      ];
    }

    if (p === "Shaurya Portfolio/⭐ Start Here") {
      return [
        { id: "sh-welcome", name: "01_Welcome.md", kind: "Markdown", size: "2 KB", dateModified: "Today", previewData: { id: "sh-1", title: "Welcome to my Portfolio OS", subtitle: "⭐ Start Here", image: "/login-icon.jpeg", kicker: "Introduction", description: "Navigate this portfolio just like a real Mac. Double click files to view my case studies and career journey." } },
        { id: "sh-who", name: "02_Who_I_Am.md", kind: "Markdown", size: "4 KB", dateModified: "Today", previewData: { ...aboutItem, title: "Who I Am" } },
        { id: "sh-focus", name: "03_Current_Focus.md", kind: "Markdown", size: "2 KB", dateModified: "Today", previewData: { id: "a-focus", title: "Current Focus", subtitle: "Goals", image: "/login-icon.jpeg", kicker: "Profile", description: PERSONAL_INFO.about.goals } },
        { id: "sh-featured", name: "04_Developer_Workspace", kind: "Folder", size: "—", dateModified: "Today", previewData: projectItems[0] },
        { id: "sh-achievements", name: "05_Top_Achievements", kind: "Folder", size: "—", dateModified: "Today", previewData: achievementItems[0] },
        { id: "sh-resume", name: "06_Resume.pdf", kind: "Resume", size: "123 KB", dateModified: "Today", previewData: resumeItem },
        { id: "sh-contact", name: "07_Contact.vcf", kind: "Contact", size: "1 KB", dateModified: "Today", previewData: { id: "c-email", title: SOCIALS.email, subtitle: "Contact", image: "/icons/mail.png", kicker: "Contact", description: "Let's connect.", actions: [{ label: "Send Email", href: `mailto:${SOCIALS.email}` }] } }
      ];
    }
    
    // Redirect Start Here's nested folders to actual folders
    if (p === "Shaurya Portfolio/Start Here/04_Developer_Workspace") return [
      { id: "dw-featured", name: "⭐ Featured", kind: "Folder", size: "—", dateModified: "Today", previewData: projectItems[0] },
      { id: "dw-mobile", name: "📱 Mobile", kind: "Folder", size: "—", dateModified: "Today", previewData: projectItems[0] },
      { id: "dw-research", name: "🧪 Research", kind: "Folder", size: "—", dateModified: "Today", previewData: projectItems[0] },
      { id: "dw-archive", name: "📦 Archive", kind: "Folder", size: "—", dateModified: "Today", previewData: projectItems[0] },
    ];
    if (p === "Shaurya Portfolio/Start Here/05_Top_Achievements") return achievementItems.map((role, i) => ({ id: `ach-${i}`, name: `${role.title.replace(/[^a-zA-Z0-9 ]/g, "")}.rtf`.replace(/\s+/g, "_"), kind: "Document" as const, size: "3 KB", dateModified: role.meta || "2025", previewData: role })).slice(0, 3);

    if (p === "Shaurya Portfolio/Experience") {
      return [...INTERNSHIPS, ...EXPERIENCE].map((exp, i) => ({
        id: experienceItems[i].id, name: `${exp.company.replace(/[^a-zA-Z0-9 ]/g, "")}_${exp.title.replace(/[^a-zA-Z0-9 ]/g, "")}.timeline`.replace(/\s+/g, "_"), kind: "Timeline" as const, size: "3 KB", dateModified: exp.date || "2025", previewData: experienceItems[i],
      }));
    }

    if (p === "Shaurya Portfolio/Developer Workspace") {
      return [
        { id: "dw-featured", name: "⭐ Featured", kind: "Folder", size: "—", dateModified: "Today", previewData: projectItems[0] },
        { id: "dw-mobile", name: "📱 Mobile", kind: "Folder", size: "—", dateModified: "Today", previewData: projectItems[0] },
        { id: "dw-research", name: "🧪 Research", kind: "Folder", size: "—", dateModified: "Today", previewData: projectItems[0] },
        { id: "dw-archive", name: "📦 Archive", kind: "Folder", size: "—", dateModified: "Today", previewData: projectItems[0] },
      ];
    }

    if (p === "Shaurya Portfolio/Developer Workspace/⭐ Featured") {
      return [
        { id: "portfolio-os", name: "PortfolioOS.app", kind: "Application", size: "120 MB", dateModified: "2026", iconUrl: projectItems[0].image, previewData: projectItems[0] },
        { id: "vibe-social", name: "Vibe Social.app", kind: "Application", size: "85 MB", dateModified: "2025", iconUrl: projectItems[1].image, previewData: projectItems[1] },
        { id: "vaultx", name: "VaultX.app", kind: "Application", size: "64 MB", dateModified: "2025", iconUrl: projectItems[2].image, previewData: projectItems[2] },
        { id: "hospital-command", name: "Hospital Command.app", kind: "Application", size: "45 MB", dateModified: "2025", iconUrl: projectItems[3].image, previewData: projectItems[3] },
      ];
    }
    
    if (p === "Shaurya Portfolio/Developer Workspace/📱 Mobile") {
      return [
        { id: "food-aid", name: "Food Aid.app", kind: "Application", size: "112 MB", dateModified: "2025", iconUrl: projectItems[4].image, previewData: projectItems[4] },
      ];
    }

    if (p === "Shaurya Portfolio/Developer Workspace/🧪 Research") {
      return [
        { id: "digital-time-capsule", name: "Digital Time Capsule.app", kind: "Application", size: "42 MB", dateModified: "2025", iconUrl: projectItems[5].image, previewData: projectItems[5] },
      ];
    }
    
    if (p === "Shaurya Portfolio/Developer Workspace/📦 Archive") {
      return [
        { id: "older-projects", name: "Older Projects.rtf", kind: "Document", size: "4 KB", dateModified: "2024", previewData: aboutItem },
      ];
    }

    if (p === "Shaurya Portfolio/Achievements") {
      return AMBASSADOR_ROLES.map((role, i) => ({
        id: `ach-${i}`, name: `${role.title.replace(/[^a-zA-Z0-9 ]/g, "")}.achievement`.replace(/\s+/g, "_"), kind: "Achievement" as const, size: "3 KB", dateModified: role.date || "2025", previewData: achievementItems[i],
      }));
    }



    if (p === "Shaurya Portfolio/Resume") {
      return [{ id: "resume-f", name: "Shaurya_Tiwari_Resume.pdf", kind: "PDF" as const, size: "123 KB", dateModified: "Today", previewData: resumeItem }];
    }

    if (p === "Shaurya Portfolio/Contact") {
      return [
        { id: "c-email", name: "Email.contact", kind: "Contact" as const, size: "1 KB", dateModified: "Today", previewData: { id: "c-email", title: SOCIALS.email, subtitle: "Email", image: "/icons/mail.png", kicker: "Contact", description: "Primary email for professional inquiries.", actions: [{ label: "Send Email", href: `mailto:${SOCIALS.email}` }] } },
        { id: "c-gh", name: "GitHub.webloc", kind: "Web Link" as const, size: "1 KB", dateModified: "Today", previewData: { id: "c-gh", title: "GitHub", subtitle: "@dr5t", image: "/icons/github.png", kicker: "Web Link", description: "Open source projects and repositories.", actions: [{ label: "Visit", href: SOCIALS.github }] } },
        { id: "c-li", name: "LinkedIn.webloc", kind: "Web Link" as const, size: "1 KB", dateModified: "Today", previewData: { id: "c-li", title: "LinkedIn", subtitle: "Professional", image: "/icons/linkedin.png", kicker: "Web Link", description: "Professional network profile.", actions: [{ label: "Visit", href: SOCIALS.linkedin }] } },
      ];
    }

    return [];
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const getFiles = useCallback((): VirtualFile[] => {
    if (currentPath[0] === "Recents") {
      return [
        { id: "r-about", name: "AboutMe.md", kind: "Markdown", size: "4 KB", dateModified: "Today", previewData: aboutItem },
        { id: "r-resume", name: "Resume.pdf", kind: "Resume", size: "123 KB", dateModified: "Today", previewData: resumeItem },
        { id: "r-edu", name: "University_Degree.pdf", kind: "Certificate", size: "1.4 MB", iconUrl: "/certifications/uu-logo.png", dateModified: PERSONAL_INFO.education.timeline, previewData: educationItem },
        ...(projectItems.length > 0 ? [{ id: projectItems[0].id, name: `${projectItems[0].title.replace(/\s+/g, "_")}.app`, kind: "Application" as const, size: "45 MB", dateModified: "2026", iconUrl: projectItems[0].image, previewData: projectItems[0] }] : []),
      ];
    }
    
    if (currentPath[0] === "Desktop") {
      return [
        { id: "desk-portfolio", name: "Portfolio", kind: "Folder", size: "—", dateModified: "Today", previewData: aboutItem },
        { id: "desk-journey", name: "Journey.timeline", kind: "Timeline", size: "4 KB", dateModified: "Today", previewData: aboutItem },
      ];
    }
    
    if (currentPath[0] === "Downloads") {
      return [
        { id: "dl-resume", name: "Shaurya_Tiwari_Resume.pdf", kind: "PDF", size: "123 KB", dateModified: "Today", previewData: resumeItem }
      ];
    }

    const files = getFilesForPath(currentPath);
    let finalFiles = files;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      finalFiles = files.filter((f) => f.name.toLowerCase().includes(q) || f.previewData.title.toLowerCase().includes(q));
    }
    return finalFiles.map(f => renamedFiles[f.id] ? { ...f, name: renamedFiles[f.id] } : f);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentPath, searchQuery, getFilesForPath, renamedFiles]);

  const files = getFiles();
  const selectedFiles = files.filter(f => selectedFileIds.includes(f.id));
  const selectedFile = selectedFiles[0] || null;
  const folderName = currentPath[currentPath.length - 1];

  /* ─── Navigation ────────────────────────────────────────── */

  const navigateTo = useCallback((newPath: string[]) => {
    setPathHistory((prev) => {
      const trimmed = prev.slice(0, historyIndex + 1);
      trimmed.push(newPath);
      setHistoryIndex(trimmed.length - 1);
      return trimmed;
    });
    setCurrentPath(newPath);
    setSelectedFileIds([]);
    setQuickLookOpen(false);
  }, [historyIndex]);

  const goBack = useCallback(() => {
    if (historyIndex > 0) {
      const i = historyIndex - 1;
      setHistoryIndex(i);
      setCurrentPath(pathHistory[i]);
      setSelectedFileIds([]);
    }
  }, [historyIndex, pathHistory]);

  const goForward = useCallback(() => {
    if (historyIndex < pathHistory.length - 1) {
      const i = historyIndex + 1;
      setHistoryIndex(i);
      setCurrentPath(pathHistory[i]);
      setSelectedFileIds([]);
    }
  }, [historyIndex, pathHistory]);

  const handleDoubleClick = useCallback((file: VirtualFile) => {
    if (file.kind === "Folder") {
      navigateTo([...currentPath, file.name]);
    } else if (file.kind === "Resume" || file.kind === "PDF") {
      useWorkspaceStore.getState().openApp("preview");
    } else if (file.kind === "Application") {
      if (file.name.includes("Certificates")) {
        useWorkspaceStore.getState().openApp("certificates");
      } else if (file.name.includes("Experience")) {
        useWorkspaceStore.getState().openApp("experience");
      } else {
        useWorkspaceStore.getState().openApp("developer-workspace");
      }
    } else if (file.kind === "Markdown") {
      useWorkspaceStore.getState().openApp("about-me");
    } else if (file.kind === "Timeline") {
      useWorkspaceStore.getState().openApp("journey");
    } else if (file.kind === "Certificate") {
      useWorkspaceStore.getState().openApp("certificates");
    } else if (file.kind === "Achievement") {
      useWorkspaceStore.getState().openApp("achievements");
    } else if (file.kind === "Web Link") {
      const href = file.previewData.actions?.[0]?.href;
      if (href) window.open(href, "_blank");
    } else if (file.kind === "Contact") {
      useWorkspaceStore.getState().openApp("contacts");
    }
    
    // Clear selection so the detail pane doesn't stay open mimicking a second app window
    if (file.kind !== "Folder") {
      setSelectedFileIds([]);
    }
  }, [currentPath, navigateTo]);

  const handleSidebarClick = useCallback((id: string, label: string) => {
    if (id === "recents") navigateTo(["Recents"]);
    else if (id === "desktop") navigateTo(["Desktop"]);
    else if (id === "downloads") navigateTo(["Downloads"]);
    else if (id === "macbook") navigateTo(["Shaurya Portfolio"]);
    else if (id === "start-here") useWorkspaceStore.getState().openApp("start-here");
    else if (id === "about") useWorkspaceStore.getState().openApp("about-me");
    else if (id === "journey") useWorkspaceStore.getState().openApp("journey");
    else navigateTo(["Shaurya Portfolio", label]);
    
    setSelectedFileIds([]);
  }, [navigateTo]);

  const isActive = useCallback((id: string, label: string) => {
    if (id === "recents") return currentPath[0] === "Recents";
    if (id === "desktop") return currentPath[0] === "Desktop";
    if (id === "downloads") return currentPath[0] === "Downloads";
    if (id === "macbook") return currentPath.length === 1 && currentPath[0] === "Shaurya Portfolio";
    return currentPath.length > 1 && currentPath[1] === label;
  }, [currentPath]);

  /* ─── Keyboard shortcuts ────────────────────────────────── */

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      // Only process shortcuts if Finder is the focused window
      if (focusedWindowId !== "finder") return;
      
      const tag = document.activeElement?.tagName;
      
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      
      if (e.code === "Space" && selectedFile && !editingFileId) { 
        e.preventDefault(); 
        setQuickLookOpen((v) => !v); 
      }
      if (e.code === "Escape" && quickLookOpen) { 
        setQuickLookOpen(false); 
      }
      if (e.code === "Escape" && editingFileId) { 
        setEditingFileId(null); 
      }
      if (e.code === "Enter" && selectedFileIds.length === 1 && !quickLookOpen) {
        e.preventDefault();
        setEditingFileId(selectedFileIds[0]);
        const file = files.find(f => f.id === selectedFileIds[0]);
        if (file) setEditingValue(file.name);
      }
      
      // Cmd + O to open file
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "o" && selectedFileIds.length > 0 && !quickLookOpen && !editingFileId) {
        e.preventDefault();
        selectedFileIds.forEach(id => {
          const file = files.find(f => f.id === id);
          if (file) handleDoubleClick(file);
        });
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [selectedFile, selectedFileIds, quickLookOpen, editingFileId, files, focusedWindowId, handleDoubleClick]);

  /* ─── Render ────────────────────────────────────────────── */

  const handleRenameSubmit = () => {
    if (editingFileId && editingValue.trim()) {
      setRenamedFiles(prev => ({ ...prev, [editingFileId]: editingValue.trim() }));
    }
    setEditingFileId(null);
  };

  const handleContextMenu = (e: React.MouseEvent, file?: VirtualFile) => {
    e.preventDefault();
    e.stopPropagation();
    if (file && !selectedFileIds.includes(file.id)) {
       setSelectedFileIds([file.id]);
    } else if (!file && selectedFileIds.length > 0) {
       setSelectedFileIds([]);
    }
    if (editingFileId) setEditingFileId(null);
    
    const x = Math.min(e.clientX, window.innerWidth - 200);
    const y = Math.min(e.clientY, window.innerHeight - 250);
    setContextMenu({ x, y, fileId: file ? file.id : null });
  };

  const handleFileClick = (e: React.MouseEvent, file: VirtualFile) => {
    e.stopPropagation();
    playSound("click");
    if (editingFileId) setEditingFileId(null);
    if (e.metaKey || e.ctrlKey) {
      setSelectedFileIds(prev =>
        prev.includes(file.id) ? prev.filter(id => id !== file.id) : [...prev, file.id]
      );
    } else {
      setSelectedFileIds([file.id]);
    }
  };

  return (
    <div className="flex h-full overflow-hidden text-[13px] text-neutral-800 dark:text-neutral-200 bg-white dark:bg-transparent" onClick={() => { setSelectedFileIds([]); setEditingFileId(null); }} onContextMenu={(e) => handleContextMenu(e)}>

      {/* ── Sidebar ─────────────────────────────────────────── */}
      <aside className="relative flex w-[220px] min-w-[220px] shrink-0 flex-col finder-sidebar select-none transition-all duration-300">

        {/* Traffic lights — positioned in sidebar top */}
        <div className="h-[52px] flex items-center pl-[14px] gap-[8px] group/tl shrink-0">
          <button onClick={(e) => { e.stopPropagation(); closeApp("finder"); }} className="w-3 h-3 rounded-full bg-[#ff5f57] border border-[#e0443e]/60 flex items-center justify-center cursor-default shadow-sm transition-transform active:scale-90">
            <X className="w-[6px] h-[6px] opacity-0 group-hover/tl:opacity-100 text-[#4d0000] transition-opacity" />
          </button>
          <button onClick={(e) => { e.stopPropagation(); minimizeApp("finder"); }} className="w-3 h-3 rounded-full bg-[#febc2e] border border-[#dea123]/60 flex items-center justify-center cursor-default shadow-sm transition-transform active:scale-90">
            <Minus className="w-[6px] h-[6px] opacity-0 group-hover/tl:opacity-100 text-[#5a3d00] transition-opacity" />
          </button>
          <button onClick={(e) => { e.stopPropagation(); maximizeApp("finder"); }} className="w-3 h-3 rounded-full bg-[#28c840] border border-[#1aab29]/60 flex items-center justify-center cursor-default shadow-sm transition-transform active:scale-90">
            <Maximize2 className="w-[6px] h-[6px] opacity-0 group-hover/tl:opacity-100 text-[#0a4d00] transition-opacity" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-2.5 pb-3 space-y-5">
          {/* Favorites */}
          <div>
            <div className="px-2 pb-1.5 text-[11px] font-semibold text-[#8a8a8a] tracking-wide">Favorites</div>
            {SIDEBAR_FAVORITES.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.id, item.label);
              return (
                <button
                  key={item.id}
                  onClick={(e) => { e.stopPropagation(); handleSidebarClick(item.id, item.label); }}
                  className={`flex w-full items-center gap-2 rounded-lg px-2 py-1 text-[13px] transition-colors cursor-default ${
                    active
                      ? "bg-black/[0.05] dark:bg-[rgba(255,255,255,0.08)] font-medium text-black dark:text-white"
                      : "text-neutral-700 dark:text-[#c9c9c9] hover:bg-black/[0.03] dark:hover:bg-white/[0.05]"
                  }`}
                >
                  <Icon className={`w-4 h-4 shrink-0 ${active ? "text-[#007AFF]" : "text-[#007AFF]/80"}`} strokeWidth={active ? 2.5 : 2} />
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* Portfolio */}
          <div>
            <div className="px-2 pb-1.5 text-[11px] font-semibold text-[#8a8a8a] tracking-wide mt-2">Portfolio</div>
            {SIDEBAR_PORTFOLIO.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.id, item.label);
              return (
                <button
                  key={item.id}
                  onClick={(e) => { e.stopPropagation(); handleSidebarClick(item.id, item.label); }}
                  className={`flex w-full items-center gap-2 rounded-lg px-2 py-1 text-[13px] transition-colors cursor-default ${
                    active
                      ? "bg-black/[0.05] dark:bg-[rgba(255,255,255,0.08)] font-medium text-black dark:text-white"
                      : "text-neutral-700 dark:text-[#c9c9c9] hover:bg-black/[0.03] dark:hover:bg-white/[0.05]"
                  }`}
                >
                  <Icon className={`w-4 h-4 shrink-0 ${active ? "text-[#007AFF]" : "text-[#007AFF]/80"}`} strokeWidth={active ? 2.5 : 2} />
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </aside>

      {/* ── Main Area ───────────────────────────────────────── */}
      <section className="flex min-w-0 flex-1 flex-col overflow-hidden bg-white dark:bg-[rgba(8,12,20,0.88)] shadow-[inset_150px_150px_300px_rgba(0,0,0,0.2)]">

        {/* Toolbar — unified with titlebar, 56px */}
        <div className="handle flex h-[56px] shrink-0 items-center justify-between finder-toolbar px-3 cursor-default select-none gap-2">

          {/* Left side: nav arrows + title */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-0">
              <button onClick={(e) => { e.stopPropagation(); goBack(); }} disabled={historyIndex <= 0} className="p-1 rounded text-neutral-600 dark:text-neutral-400 hover:bg-black/[0.05] dark:hover:bg-white/[0.08] disabled:opacity-30 transition-colors">
                <ChevronLeft className="w-5 h-5" strokeWidth={2} />
              </button>
              <button onClick={(e) => { e.stopPropagation(); goForward(); }} disabled={historyIndex >= pathHistory.length - 1} className="p-1 rounded text-neutral-600 dark:text-neutral-400 hover:bg-black/[0.05] dark:hover:bg-white/[0.08] disabled:opacity-30 transition-colors">
                <ChevronRight className="w-5 h-5" strokeWidth={2} />
              </button>
            </div>

            <span className="text-[14px] font-bold text-neutral-800 dark:text-neutral-200 tracking-tight drop-shadow-sm">
              {folderName}
            </span>
          </div>

          {/* Right side: view mode + search */}
          <div className="flex items-center gap-1.5">
            {/* Segmented view control */}
            <div className="flex rounded-md overflow-hidden border border-black/[0.06] dark:border-white/[0.08] bg-black/[0.03] dark:bg-white/[0.03]">
              {([
                { mode: "grid" as const, icon: Grid, tip: "Icons" },
                { mode: "list" as const, icon: List, tip: "List" },
                { mode: "column" as const, icon: Columns, tip: "Columns" },
                { mode: "gallery" as const, icon: LayoutGrid, tip: "Gallery" },
              ]).map(({ mode, icon: Icon, tip }, i) => (
                <button
                  key={mode}
                  onClick={(e) => { e.stopPropagation(); setViewMode(mode); }}
                  title={tip}
                  className={`px-1.5 py-1 transition-colors ${i > 0 ? "border-l border-black/[0.06] dark:border-white/[0.08]" : ""} ${
                    viewMode === mode
                      ? "bg-white dark:bg-white/[0.12] shadow-sm text-neutral-800 dark:text-white"
                      : "text-neutral-500 dark:text-neutral-400 hover:bg-black/[0.04] dark:hover:bg-white/[0.06]"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" strokeWidth={1.8} />
                </button>
              ))}
            </div>

            {/* Search */}
            <div className="relative flex items-center gap-1.5 px-3 py-0 h-[36px] rounded-full border border-black/[0.1] dark:border-[rgba(255,255,255,0.08)] bg-white dark:bg-[rgba(255,255,255,0.06)] w-48 shadow-sm" onClick={(e) => e.stopPropagation()}>
              <Search className="w-3.5 h-3.5 text-neutral-400 shrink-0" strokeWidth={2.5} />
              <input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search"
                className="w-full bg-transparent text-[13px] outline-none text-neutral-800 dark:text-white placeholder:text-neutral-400"
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery("")} className="text-neutral-400 hover:text-neutral-600 shrink-0">
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* ── Content + Inspector ─────────────────────────────── */}
        <div className="relative flex min-h-0 flex-1 flex-col">
          <div className="min-w-0 flex-1 overflow-y-auto bg-transparent custom-scrollbar" onClick={(e) => { e.stopPropagation(); setSelectedFileIds([]); }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={`${currentPath.join("/")}-${viewMode}-${searchQuery}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.1 }}
                className="h-full"
              >
                {files.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full text-neutral-400 dark:text-neutral-500 gap-3 pt-20">
                    <div className="w-16 h-16 opacity-30">
                      <Folder className="w-full h-full stroke-[1]" />
                    </div>
                    <div className="text-sm">No items match your search.</div>
                  </div>
                ) : (
                  <>
                    {/* Grid View */}
                    {viewMode === "grid" && (
                  <div 
                    ref={gridRef}
                    onMouseDown={handleGridMouseDown}
                    onMouseMove={handleGridMouseMove}
                    className="relative grid grid-cols-[repeat(auto-fill,minmax(140px,1fr))] justify-items-center gap-y-[30px] p-10 min-h-full"
                  >
                    {selectionBox && (
                      <div
                        className="absolute bg-[#007AFF]/20 border border-[#007AFF]/60 pointer-events-none z-50 rounded-[2px]"
                        style={{
                          left: selectionBox.left,
                          top: selectionBox.top,
                          width: selectionBox.width,
                          height: selectionBox.height
                        }}
                      />
                    )}
                    {files.map((file) => {
                      const sel = selectedFileIds.includes(file.id);
                      return (
                        <div
                          key={file.id}
                          role="button"
                          tabIndex={0}
                          aria-label={file.name}
                          onClick={(e) => handleFileClick(e, file)}
                          onDoubleClick={() => handleDoubleClick(file)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              handleDoubleClick(file);
                            }
                          }}
                          className="flex flex-col items-center gap-2 cursor-default select-none w-[110px] file-item focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-xl"
                          data-id={file.id}
                        >
                          <div className={`p-2 rounded-xl transition-all flex items-center justify-center w-[84px] h-[84px] ${sel ? "bg-black/20 dark:bg-white/10 shadow-sm" : ""}`}>
                            <div className={`w-[80px] h-[80px] flex items-center justify-center ${sel ? "brightness-90" : ""}`}>
                              <FileIcon kind={file.kind} name={file.name} iconUrl={file.iconUrl} size="xl" />
                            </div>
                          </div>
                          <span className={`text-[12px] leading-snug text-center max-w-full px-2 py-0.5 rounded-[4px] line-clamp-2 ${
                            sel ? "bg-[#0058D0] text-white" : "text-neutral-800 dark:text-neutral-200"
                          }`}>
                            {editingFileId === file.id ? (
                              <input
                                autoFocus
                                value={editingValue}
                                onChange={(e) => setEditingValue(e.target.value)}
                                onBlur={handleRenameSubmit}
                                onKeyDown={(e) => {
                                  if (e.key === "Enter") handleRenameSubmit();
                                  if (e.key === "Escape") setEditingFileId(null);
                                }}
                                onClick={(e) => e.stopPropagation()}
                                className="bg-transparent text-center text-white outline-none ring-1 ring-white/50 rounded-sm w-full"
                              />
                            ) : (
                              file.name
                            )}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* List View */}
                {viewMode === "list" && (
                  <div className="text-[12px]">
                    {/* Column headers */}
                    <div className="flex items-center px-5 py-1 border-b border-neutral-200/60 dark:border-white/[0.06] text-[11px] font-medium text-neutral-500 dark:text-neutral-500 select-none cursor-default bg-[#f6f6f6] dark:bg-[#2b2b2b]">
                      <div className="flex-1 min-w-0">Name</div>
                      <div className="w-20 text-right">Date Modified</div>
                      <div className="w-16 text-right">Size</div>
                      <div className="w-24 text-right pr-2">Kind</div>
                    </div>
                    {files.map((file, i) => {
                      const sel = selectedFileIds.includes(file.id);
                      return (
                        <div
                          key={file.id}
                          role="button"
                          tabIndex={0}
                          aria-label={file.name}
                          onClick={(e) => handleFileClick(e, file)}
                          onDoubleClick={() => handleDoubleClick(file)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              handleDoubleClick(file);
                            }
                          }}
                          className={`flex items-center px-5 py-[3px] cursor-default select-none transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500 ${
                            sel
                              ? "bg-[#007AFF] text-white"
                              : i % 2 === 0
                                ? "bg-white dark:bg-[#1e1e1e] hover:bg-neutral-100 dark:hover:bg-white/[0.04]"
                                : "bg-neutral-50/50 dark:bg-white/[0.015] hover:bg-neutral-100 dark:hover:bg-white/[0.04]"
                          }`}
                        >
                          <div className="flex-1 min-w-0 flex items-center gap-2">
                            <FileIcon kind={file.kind} name={file.name} iconUrl={file.iconUrl} size="sm" />
                            {editingFileId === file.id ? (
                              <input
                                autoFocus
                                value={editingValue}
                                onChange={(e) => setEditingValue(e.target.value)}
                                onBlur={handleRenameSubmit}
                                onKeyDown={(e) => {
                                  if (e.key === "Enter") handleRenameSubmit();
                                  if (e.key === "Escape") setEditingFileId(null);
                                }}
                                onClick={(e) => e.stopPropagation()}
                                className="bg-transparent text-white outline-none ring-1 ring-white/50 rounded-sm flex-1 min-w-0"
                              />
                            ) : (
                              <span className="truncate">{file.name}</span>
                            )}
                          </div>
                          <div className={`w-20 text-right text-[11px] ${sel ? "text-white/80" : "text-neutral-400"}`}>{file.dateModified}</div>
                          <div className={`w-16 text-right text-[11px] ${sel ? "text-white/80" : "text-neutral-400"}`}>{file.size}</div>
                          <div className={`w-24 text-right pr-2 text-[11px] ${sel ? "text-white/80" : "text-neutral-400"}`}>{file.kind}</div>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* Gallery View */}
                {viewMode === "gallery" && (
                  <div className="flex flex-col h-full">
                    <div className="flex-1 flex items-center justify-center p-6 min-h-0">
                      {selectedFileIds.length === 0 ? (
                        <div className="text-neutral-400 dark:text-neutral-500 text-sm">Select an item to preview</div>
                      ) : selectedFileIds.length === 1 && selectedFile ? (
                        <div className="flex flex-col items-center gap-3">
                          <FileIcon kind={selectedFile.kind} name={selectedFile.name} iconUrl={selectedFile.iconUrl} size="xl" />
                          <div className="text-center">
                            <div className="text-base font-semibold">{selectedFile.name}</div>
                            <div className="text-[11px] text-neutral-500 dark:text-neutral-400 mt-0.5">{selectedFile.kind} · {selectedFile.size}</div>
                          </div>
                        </div>
                      ) : (
                        <div className="flex flex-col items-center gap-3">
                          <div className="text-5xl text-neutral-300 dark:text-neutral-600 font-light">{selectedFileIds.length}</div>
                          <div className="text-neutral-500 dark:text-neutral-400 text-sm font-medium">Items Selected</div>
                        </div>
                      )}
                    </div>
                    <div className="border-t border-neutral-200/60 dark:border-white/[0.06] bg-[#f6f6f6] dark:bg-[#2b2b2b] px-4 py-2 flex gap-1.5 overflow-x-auto shrink-0">
                      {files.map((file) => {
                        const sel = selectedFileIds.includes(file.id);
                        return (
                          <div
                            key={file.id}
                            onClick={(e) => handleFileClick(e, file)}
                            className={`flex flex-col items-center p-1.5 rounded-md cursor-default select-none w-14 shrink-0 transition-colors ${
                              sel ? "bg-[#007AFF]/15 ring-1 ring-[#007AFF]" : "hover:bg-black/[0.04] dark:hover:bg-white/[0.06]"
                            }`}
                          >
                            <FileIcon kind={file.kind} name={file.name} iconUrl={file.iconUrl} size="md" />
                            {editingFileId === file.id ? (
                              <input
                                autoFocus
                                value={editingValue}
                                onChange={(e) => setEditingValue(e.target.value)}
                                onBlur={handleRenameSubmit}
                                onKeyDown={(e) => {
                                  if (e.key === "Enter") handleRenameSubmit();
                                  if (e.key === "Escape") setEditingFileId(null);
                                }}
                                onClick={(e) => e.stopPropagation()}
                                className="bg-transparent text-center text-white outline-none ring-1 ring-white/50 rounded-sm w-full text-[8px] mt-0.5"
                              />
                            ) : (
                              <span className="text-[8px] text-center truncate w-full mt-0.5">{file.name}</span>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Column View */}
                {viewMode === "column" && (
                  <div className="flex h-full divide-x divide-neutral-200/60 dark:divide-white/[0.06]">
                    <div className="w-1/2 overflow-y-auto">
                      {files.map((file) => {
                        const sel = selectedFileIds.includes(file.id);
                        return (
                          <div
                            key={file.id}
                            role="button"
                            tabIndex={0}
                            aria-label={file.name}
                            onClick={(e) => handleFileClick(e, file)}
                            onDoubleClick={() => handleDoubleClick(file)}
                            onKeyDown={(e) => {
                              if (e.key === "Enter" || e.key === " ") {
                                e.preventDefault();
                                handleDoubleClick(file);
                              }
                            }}
                            className={`flex items-center justify-between px-3 py-[5px] cursor-default select-none text-[12px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500 rounded-sm ${
                              sel ? "bg-[#007AFF] text-white" : "hover:bg-neutral-100 dark:hover:bg-white/[0.04]"
                            }`}
                          >
                            <div className="flex items-center gap-2 min-w-0">
                              <FileIcon kind={file.kind} name={file.name} iconUrl={file.iconUrl} size="sm" />
                              {editingFileId === file.id ? (
                                <input
                                  autoFocus
                                  value={editingValue}
                                  onChange={(e) => setEditingValue(e.target.value)}
                                  onBlur={handleRenameSubmit}
                                  onKeyDown={(e) => {
                                    if (e.key === "Enter") handleRenameSubmit();
                                    if (e.key === "Escape") setEditingFileId(null);
                                  }}
                                  onClick={(e) => e.stopPropagation()}
                                  className="bg-transparent text-white outline-none ring-1 ring-white/50 rounded-sm flex-1 min-w-0"
                                />
                              ) : (
                                <span className="truncate">{file.name}</span>
                              )}
                            </div>
                            {file.kind === "Folder" && <ChevronRight className={`w-3.5 h-3.5 shrink-0 ${sel ? "text-white/70" : "text-neutral-300 dark:text-neutral-600"}`} />}
                          </div>
                        );
                      })}
                    </div>
                    <div className="w-1/2 overflow-y-auto p-4 flex flex-col pt-12 items-center">
                      {selectedFileIds.length === 0 ? (
                        <div className="text-neutral-400 dark:text-neutral-500 text-sm">No selection</div>
                      ) : selectedFileIds.length === 1 && selectedFile ? (
                        <>
                          <FileIcon kind={selectedFile.kind} name={selectedFile.name} iconUrl={selectedFile.iconUrl} size="xl" />
                          <div className="text-center mt-3">
                            <div className="font-semibold">{selectedFile.name}</div>
                            <div className="text-[11px] text-neutral-500 mt-1">{selectedFile.kind}</div>
                          </div>
                          <div className="w-full max-w-[200px] border-t border-neutral-200/60 dark:border-white/[0.06] mt-4 pt-3 text-[11px] space-y-1.5">
                            <div className="flex justify-between"><span className="text-neutral-400">Size</span><span>{selectedFile.size}</span></div>
                            <div className="flex justify-between"><span className="text-neutral-400">Modified</span><span>{selectedFile.dateModified}</span></div>
                            <div className="flex justify-between"><span className="text-neutral-400">Kind</span><span>{selectedFile.kind}</span></div>
                          </div>
                        </>
                      ) : (
                        <>
                          <div className="text-5xl text-neutral-300 dark:text-neutral-600 font-light">{selectedFileIds.length}</div>
                          <div className="text-neutral-500 dark:text-neutral-400 text-sm font-medium mt-3">Items Selected</div>
                        </>
                      )}
                    </div>
                  </div>
                )}
                  </>
                )}
              </motion.div>
            </AnimatePresence>
          </div>


        </div>

        {/* ── Status Bar (bottom) ─────────────────────────────── */}
        <div className="flex items-center h-7 shrink-0 border-t border-black/[0.08] dark:border-[rgba(255,255,255,0.08)] finder-statusbar px-4 text-[11px] text-neutral-500 dark:text-neutral-400 font-medium select-none cursor-default">
          <div className="flex-1 overflow-hidden truncate">
            {currentPath.join("  ▸  ")}
          </div>
          <div className="shrink-0 flex gap-4 ml-4">
            {selectedFileIds.length > 0 && <span>{selectedFileIds.length} item{selectedFileIds.length === 1 ? "" : "s"} selected</span>}
            <span>{files.length} items</span>
          </div>
        </div>
      </section>

      {/* ── Context Menu ────────────────────────────────────── */}
      <AnimatePresence>
        {contextMenu && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.1 }}
            className="fixed z-[9999] w-48 bg-white/90 dark:bg-[#2b2b2b]/90 backdrop-blur-xl border border-black/10 dark:border-white/10 rounded-lg shadow-xl overflow-hidden text-[13px] py-1 text-neutral-800 dark:text-neutral-200"
            style={{ top: contextMenu.y, left: contextMenu.x }}
            onClick={(e) => e.stopPropagation()}
            onContextMenu={(e) => { e.preventDefault(); e.stopPropagation(); }}
          >
            <button className="w-full text-left px-4 py-1 hover:bg-[#007AFF] hover:text-white" onClick={() => {
              if (contextMenu.fileId) {
                const f = files.find(f => f.id === contextMenu.fileId);
                if (f) handleDoubleClick(f);
              }
              setContextMenu(null);
            }}>Open</button>
            <div className="h-[1px] bg-black/10 dark:bg-white/10 my-1" />
            <button className="w-full text-left px-4 py-1 hover:bg-[#007AFF] hover:text-white" onClick={() => {
              setQuickLookOpen(true);
              setContextMenu(null);
            }}>Get Info</button>
            <button className="w-full text-left px-4 py-1 hover:bg-[#007AFF] hover:text-white" onClick={() => {
              if (contextMenu.fileId) {
                setEditingFileId(contextMenu.fileId);
                const f = files.find(f => f.id === contextMenu.fileId);
                if (f) setEditingValue(f.name);
              }
              setContextMenu(null);
            }}>Rename</button>
            <div className="h-[1px] bg-black/10 dark:bg-white/10 my-1" />
            <button className="w-full text-left px-4 py-1 hover:bg-[#007AFF] hover:text-white opacity-50 cursor-not-allowed">Duplicate</button>
            <button className="w-full text-left px-4 py-1 hover:bg-[#ff453a] hover:text-white opacity-50 cursor-not-allowed">Delete</button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Quick Look Overlay ──────────────────────────────── */}
      <AnimatePresence>
        {quickLookOpen && selectedFile && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/50 backdrop-blur-sm"
            onClick={() => setQuickLookOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.2, ease: [0.25, 1, 0.5, 1] }}
              className="relative w-[75vw] max-w-[800px] h-[70vh] bg-white dark:bg-[#232323] rounded-xl shadow-[0_30px_80px_rgba(0,0,0,0.45)] border border-black/[0.08] dark:border-white/[0.08] overflow-hidden flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              {/* QL Title bar */}
              <div className="h-10 flex items-center justify-between px-4 finder-toolbar border-b border-black/[0.06] dark:border-white/[0.06] select-none shrink-0 z-10">
                <button onClick={() => setQuickLookOpen(false)} className="p-1 rounded-full hover:bg-black/[0.06] dark:hover:bg-white/[0.08] text-neutral-500 transition-colors">
                  <X className="w-4 h-4" />
                </button>
                <span className="text-[13px] font-medium text-neutral-700 dark:text-neutral-300 truncate max-w-[60%]">{selectedFile.name}</span>
                <div className="w-8" />
              </div>

              {/* QL Content */}
              <div className="flex-1 overflow-auto bg-[#ECECEC] dark:bg-[#1E1E1E]">
                {selectedFile.previewData.content ? (
                  <div className="w-full min-h-full max-w-[800px] mx-auto bg-white dark:bg-[#1E1E1E] p-10 md:p-14 text-neutral-800 dark:text-neutral-200 shadow-sm overflow-y-auto">
                    {/* Header */}
                    <header className="mb-10 text-center">
                      <div className="text-[12px] font-semibold text-blue-500 uppercase tracking-widest mb-2">{selectedFile.previewData.kicker}</div>
                      <h1 className="text-3xl font-bold mb-4">{selectedFile.previewData.title}</h1>
                      <p className="text-lg text-neutral-500 dark:text-neutral-400 max-w-2xl mx-auto">{selectedFile.previewData.description}</p>
                    </header>

                    {selectedFile.previewData.image && (
                      <div className="mb-12 rounded-xl overflow-hidden shadow-lg border border-black/5 dark:border-white/5">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={selectedFile.previewData.image} alt="Hero" className="w-full h-auto object-cover" onError={(e) => { (e.target as HTMLImageElement).src = fallbackImage; }} />
                      </div>
                    )}

                    {/* Meta Grid */}
                    {(selectedFile.previewData.content.techStack || selectedFile.previewData.content.liveUrl || selectedFile.previewData.content.github) && (
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12 py-6 border-y border-neutral-200 dark:border-white/10 text-sm">
                        {selectedFile.previewData.content.techStack && (
                          <div className="col-span-2">
                            <span className="block text-neutral-500 dark:text-neutral-400 font-medium mb-1">Tech Stack</span>
                            <span className="font-medium">{selectedFile.previewData.content.techStack.join(" · ")}</span>
                          </div>
                        )}
                        {selectedFile.previewData.content.liveUrl && (
                          <div>
                            <span className="block text-neutral-500 dark:text-neutral-400 font-medium mb-1">Live</span>
                            <a href={selectedFile.previewData.content.liveUrl} target="_blank" rel="noreferrer" className="text-blue-500 hover:underline">View Project</a>
                          </div>
                        )}
                        {selectedFile.previewData.content.github && (
                          <div>
                            <span className="block text-neutral-500 dark:text-neutral-400 font-medium mb-1">Source</span>
                            <a href={selectedFile.previewData.content.github} target="_blank" rel="noreferrer" className="text-blue-500 hover:underline">GitHub</a>
                          </div>
                        )}
                      </div>
                    )}

                    <div className="space-y-12 text-[15px] leading-relaxed">
                      {selectedFile.previewData.content.overview && (
                        <section>
                          <h3 className="text-xl font-semibold mb-3">Overview</h3>
                          <p className="text-neutral-700 dark:text-neutral-300">{selectedFile.previewData.content.overview}</p>
                        </section>
                      )}
                      
                      {selectedFile.previewData.content.problem && (
                        <section>
                          <h3 className="text-xl font-semibold mb-3">The Problem</h3>
                          <p className="text-neutral-700 dark:text-neutral-300">{selectedFile.previewData.content.problem}</p>
                        </section>
                      )}

                      {selectedFile.previewData.content.research && (
                        <section>
                          <h3 className="text-xl font-semibold mb-3">Research & Planning</h3>
                          <p className="text-neutral-700 dark:text-neutral-300">{selectedFile.previewData.content.research}</p>
                        </section>
                      )}

                      {selectedFile.previewData.content.solution && (
                        <section>
                          <h3 className="text-xl font-semibold mb-3">The Solution</h3>
                          <p className="text-neutral-700 dark:text-neutral-300">{selectedFile.previewData.content.solution}</p>
                        </section>
                      )}

                      {selectedFile.previewData.content.architecture && (
                        <section>
                          <h3 className="text-xl font-semibold mb-4">Architecture</h3>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {selectedFile.previewData.content.architecture.frontend && (
                              <div className="bg-neutral-50 dark:bg-white/5 p-4 rounded-lg">
                                <span className="font-semibold block mb-2 text-sm uppercase tracking-wider">Frontend</span>
                                <ul className="list-disc pl-4 space-y-1 text-neutral-600 dark:text-neutral-400">{selectedFile.previewData.content.architecture.frontend.map((item, i) => <li key={i}>{item}</li>)}</ul>
                              </div>
                            )}
                            {selectedFile.previewData.content.architecture.backend && (
                              <div className="bg-neutral-50 dark:bg-white/5 p-4 rounded-lg">
                                <span className="font-semibold block mb-2 text-sm uppercase tracking-wider">Backend</span>
                                <ul className="list-disc pl-4 space-y-1 text-neutral-600 dark:text-neutral-400">{selectedFile.previewData.content.architecture.backend.map((item, i) => <li key={i}>{item}</li>)}</ul>
                              </div>
                            )}
                            {selectedFile.previewData.content.architecture.infrastructure && (
                              <div className="bg-neutral-50 dark:bg-white/5 p-4 rounded-lg">
                                <span className="font-semibold block mb-2 text-sm uppercase tracking-wider">Infrastructure</span>
                                <ul className="list-disc pl-4 space-y-1 text-neutral-600 dark:text-neutral-400">{selectedFile.previewData.content.architecture.infrastructure.map((item, i) => <li key={i}>{item}</li>)}</ul>
                              </div>
                            )}
                          </div>
                        </section>
                      )}

                      {selectedFile.previewData.content.challenges && (
                        <section>
                          <h3 className="text-xl font-semibold mb-3">Technical Challenges</h3>
                          <p className="text-neutral-700 dark:text-neutral-300">{selectedFile.previewData.content.challenges}</p>
                        </section>
                      )}

                      {selectedFile.previewData.content.results && (
                        <section>
                          <h3 className="text-xl font-semibold mb-3">Results & Impact</h3>
                          <p className="text-neutral-700 dark:text-neutral-300">{selectedFile.previewData.content.results}</p>
                        </section>
                      )}
                      
                      {selectedFile.previewData.content.lessonsLearned && (
                        <section>
                          <h3 className="text-xl font-semibold mb-3">Lessons Learned</h3>
                          <p className="text-neutral-700 dark:text-neutral-300">{selectedFile.previewData.content.lessonsLearned}</p>
                        </section>
                      )}
                    </div>
                  </div>
                ) : (selectedFile.kind === "PDF" || selectedFile.previewData.kicker === "Resume" || selectedFile.previewData.kicker === "Education" || selectedFile.previewData.kicker === "Certificate") ? (
                  <div className="w-full min-h-full flex items-center justify-center p-8">
                    <div className="w-full h-full max-w-[650px] bg-white rounded-lg p-10 text-neutral-800 shadow-sm overflow-y-auto">
                      <h1 className="text-2xl font-bold border-b border-neutral-200 pb-3 text-center">{selectedFile.previewData.title}</h1>
                      <p className="text-sm text-neutral-500 text-center mt-2">{selectedFile.previewData.subtitle}</p>
                      <div className="mt-6 space-y-4 text-[14px] leading-relaxed">
                        <p>{selectedFile.previewData.description}</p>
                        {selectedFile.previewData.bullets && (
                          <ul className="list-disc pl-5 space-y-1.5 text-neutral-600">
                            {selectedFile.previewData.bullets.map((b, i) => <li key={i}>{b}</li>)}
                          </ul>
                        )}
                      </div>
                    </div>
                  </div>
                ) : selectedFile.previewData.image ? (
                  <div className="w-full min-h-full flex items-center justify-center p-8">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={selectedFile.previewData.image}
                      alt={selectedFile.name}
                      className="max-h-[55vh] max-w-[65vw] object-contain rounded-lg shadow-lg"
                      onError={(e) => { (e.target as HTMLImageElement).src = fallbackImage; }}
                    />
                  </div>
                ) : (
                  <div className="w-full min-h-full flex items-center justify-center p-8">
                    <div className="text-center text-neutral-400 dark:text-neutral-500">
                      <FileIcon kind={selectedFile.kind} name={selectedFile.name} size="xl" />
                      <p className="text-sm mt-4">No preview available</p>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default FinderApp;
