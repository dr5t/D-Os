"use client";

import React, { useState, useEffect, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useWorkspaceStore } from "@/stores/workspace-store";
import {
  ChevronLeft,
  ChevronRight,
  Code,
  Folder,
  Grid,
  Image as ImageIcon,
  Link as LinkIcon,
  List,
  Search,
  User,
  X,
  Minus,
  Maximize2,
  HardDrive,
  Columns,
  LayoutGrid,
} from "lucide-react";
import {
  AMBASSADOR_ROLES,
  EXPERIENCE,
  INTERNSHIPS,
  PERSONAL_INFO,
  PROJECTS,
  SKILLS,
  SOCIALS,
} from "@/data/portfolio-data";

/* ─── Types ─────────────────────────────────────────────────── */

type PreviewItem = {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  imageStyle?: React.CSSProperties;
  kicker: string;
  description: string;
  meta?: string;
  bullets?: string[];
  actions?: { label: string; href?: string; onClick?: () => void; download?: string | boolean }[];
};

interface VirtualFile {
  id: string;
  name: string;
  kind: "Folder" | "Document" | "Application" | "Image" | "Contact" | "PDF" | "Web Link";
  size?: string;
  dateModified?: string;
  dateCreated?: string;
  iconUrl?: string;
  previewData: PreviewItem;
}

/* ─── Sidebar Config ────────────────────────────────────────── */

const SIDEBAR_FAVORITES = [
  { id: "recents", label: "Recents", emoji: "🕒" },
  { id: "about", label: "About Me", emoji: "👋" },
  { id: "projects", label: "Projects", emoji: "🚀" },
  { id: "experience", label: "Experience", emoji: "💼" },
  { id: "skills", label: "Skills", emoji: "🧠" },
  { id: "certificates", label: "Certificates", emoji: "📜" },
  { id: "achievements", label: "Achievements", emoji: "🏆" },
  { id: "resume", label: "Resume", emoji: "📝" },
  { id: "contact", label: "Contact", emoji: "✉️" },
  { id: "journey", label: "Gallery", emoji: "📸" },
] as const;

/* ─── Helpers ───────────────────────────────────────────────── */

const fallbackImage = "/wallpaper.png";

const getCertImage = (cert: string) => {
  if (cert.includes("AWS")) return "/brands/aws cloud-modified.png";
  if (cert.includes("Google") || cert.includes("Gemini")) return "/brands/google-modified.png";
  if (cert.includes("CodeAlpha")) return "/brands/code alpha-modified.png";
  return "/wallpaper.png";
};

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

const imageForSkill = (skillName: string) => {
  const key = skillName.toLowerCase();
  if (key.includes("html")) return "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg";
  if (key.includes("css") && !key.includes("tailwind")) return "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg";
  if (key.includes("javascript")) return "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg";
  if (key.includes("typescript")) return "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg";
  if (key.includes("react")) return "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg";
  if (key.includes("next")) return "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg";
  if (key.includes("tailwind")) return "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg";
  if (key.includes("node")) return "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg";
  if (key.includes("express")) return "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg";
  if (key.includes("mongodb")) return "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg";
  if (key.includes("postgres")) return "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg";
  if (key.includes("firebase")) return "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/firebase/firebase-original.svg";
  if (key.includes("mysql")) return "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg";
  if (key.includes("prisma")) return "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/prisma/prisma-original.svg";
  if (key.includes("graphql")) return "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/graphql/graphql-plain.svg";
  if (key.includes("docker")) return "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg";
  if (key.includes("figma")) return "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg";
  if (key.includes("github") || key.includes("git")) return "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg";
  if (key === "go") return "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/go/go-original.svg";
  if (key.includes("public speaking")) return "https://img.icons8.com/color/512/microphone.png";
  if (key.includes("event organizing")) return "https://img.icons8.com/color/512/calendar--v1.png";
  if (key.includes("community building")) return "https://img.icons8.com/color/512/people.png";
  if (key.includes("developer advocacy")) return "https://img.icons8.com/color/512/commercial.png";
  return "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/devicon/devicon-original.svg";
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
  const innerText = { sm: "text-[5px]", md: "text-[6px]", lg: "text-[9px]", xl: "text-[11px]" }[size];
  const innerIcon = { sm: "w-1.5 h-1.5", md: "w-3 h-3", lg: "w-6 h-6", xl: "w-8 h-8" }[size];

  if (iconUrl) {
    return (
      <div className={`${dims} flex items-center justify-center shrink-0`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={iconUrl} alt={name} className={`${iconDims} object-contain drop-shadow-sm`} />
      </div>
    );
  }

  // Native macOS blue folder
  if (kind === "Folder") {
    return (
      <div className={`${dims} flex items-center justify-center shrink-0 drop-shadow-[0_4px_6px_rgba(0,0,0,0.15)] transition-transform`}>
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
      </div>
    );
  }

  // Application icon — rounded rect with gradient
  if (kind === "Application") {
    const r = size === "sm" ? 3 : size === "md" ? 6 : size === "lg" ? 14 : 18;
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

  // PDF — white page with dog-ear + red badge
  if (kind === "PDF") {
    return (
      <div className={`${dims} flex items-center justify-center shrink-0`}>
        <div className={`${iconDims} relative`}>
          <svg viewBox="0 0 44 56" className="w-full h-full">
            <path d="M0 4 Q0 0 4 0 L30 0 L44 14 L44 52 Q44 56 40 56 L4 56 Q0 56 0 52 Z" fill="#F5F5F5" stroke="#D4D4D4" strokeWidth="1" />
            <path d="M30 0 L30 10 Q30 14 34 14 L44 14" fill="#E0E0E0" stroke="#D4D4D4" strokeWidth="0.5" />
          </svg>
          <div className={`absolute bottom-1 left-1/2 -translate-x-1/2 bg-[#E53935] text-white font-bold uppercase rounded-[2px] px-1 ${innerText} leading-tight`}>
            PDF
          </div>
        </div>
      </div>
    );
  }

  // Contact card
  if (kind === "Contact") {
    return (
      <div className={`${dims} flex items-center justify-center shrink-0`}>
        <div className={`${iconDims} rounded-lg bg-gradient-to-b from-white to-neutral-100 dark:from-neutral-700 dark:to-neutral-800 border border-neutral-300 dark:border-neutral-600 shadow-sm flex items-center justify-center`}>
          <User className={`${innerIcon} text-neutral-500 dark:text-neutral-300`} />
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
  const { closeApp, minimizeApp, maximizeApp } = useWorkspaceStore();

  // Navigation
  const [currentPath, setCurrentPath] = useState<string[]>(["Shaurya Portfolio"]);
  const [pathHistory, setPathHistory] = useState<string[][]>([["Shaurya Portfolio"]]);
  const [historyIndex, setHistoryIndex] = useState(0);

  // View
  const [viewMode, setViewMode] = useState<"grid" | "list" | "gallery" | "column">("grid");
  const [searchQuery, setSearchQuery] = useState("");
  const [searchExpanded, setSearchExpanded] = useState(false);
  const [selectedFile, setSelectedFile] = useState<VirtualFile | null>(null);
  const [quickLookOpen, setQuickLookOpen] = useState(false);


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
    bullets: [project.description, `Stack: ${project.techStack?.join(", ") ?? "Modern web stack"}`],
    actions: [
      { label: "Open Project", href: project.link },
      { label: "Source Code", href: project.github },
    ],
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
        { id: "d-about", name: "About Me", kind: "Folder", size: "—", dateModified: "Today", previewData: aboutItem },
        { id: "d-projects", name: "Projects", kind: "Folder", size: "—", dateModified: "Today", previewData: projectItems[0] },
        { id: "d-experience", name: "Experience", kind: "Folder", size: "—", dateModified: "Today", previewData: experienceItems[0] },
        { id: "d-skills", name: "Skills", kind: "Folder", size: "—", dateModified: "Today", previewData: aboutItem },
        { id: "d-achievements", name: "Achievements", kind: "Folder", size: "—", dateModified: "Today", previewData: achievementItems[0] },
        { id: "d-certificates", name: "Certificates", kind: "Folder", size: "—", dateModified: "Today", previewData: educationItem },
        { id: "d-journey", name: "Journey", kind: "Folder", size: "—", dateModified: "Today", previewData: aboutItem },
        { id: "f-resume", name: "Resume.pdf", kind: "PDF", size: "123 KB", dateModified: "Today", previewData: resumeItem },
        { id: "f-contact", name: "Contact.vcf", kind: "Contact", size: "1 KB", dateModified: "Today", previewData: { id: "contact", title: SOCIALS.email, subtitle: "Contact Card", image: "/icons/mail.png", kicker: "Contact", description: "Professional contact for opportunities and collaboration.", actions: [{ label: "Send Email", href: `mailto:${SOCIALS.email}` }] } },
      ];
    }

    if (p === "Shaurya Portfolio/About Me") {
      return [
        { id: "a-pic", name: "Profile_Photo.jpg", kind: "Image", size: "240 KB", dateModified: "Today", iconUrl: "/login-icon.jpeg", previewData: aboutItem },
        { id: "a-bio", name: "Bio.rtf", kind: "Document", size: "4 KB", dateModified: "Today", previewData: { ...aboutItem, id: "a-bio", title: "Short Bio" } },
        { id: "a-focus", name: "Current_Focus.rtf", kind: "Document", size: "2 KB", dateModified: "Today", previewData: { id: "a-focus", title: "Current Focus", subtitle: "Goals", image: "/login-icon.jpeg", kicker: "Profile", description: PERSONAL_INFO.about.goals } },
        { id: "a-loc", name: "Location.rtf", kind: "Document", size: "1 KB", dateModified: "Today", previewData: { id: "a-loc", title: "Location", subtitle: PERSONAL_INFO.address, image: "/login-icon.jpeg", kicker: "Profile", description: `Based in ${PERSONAL_INFO.address}. Open to relocation.` } },
        { id: "a-social", name: "Social_Links.webloc", kind: "Web Link", size: "1 KB", dateModified: "Today", previewData: { id: "a-social", title: "Social Links", subtitle: "Online Profiles", image: "/login-icon.jpeg", kicker: "Profile", description: "GitHub, LinkedIn, and professional online presence.", actions: [{ label: "GitHub", href: SOCIALS.github }, { label: "LinkedIn", href: SOCIALS.linkedin }] } },
      ];
    }

    if (p === "Shaurya Portfolio/Projects") {
      return projectItems.map((proj) => ({
        id: proj.id, name: `${proj.title.replace(/\s+/g, "_")}.app`, kind: "Application" as const, size: "45 MB", dateModified: "2026", iconUrl: proj.image.startsWith("http") ? proj.image : undefined, previewData: proj,
      }));
    }

    if (p === "Shaurya Portfolio/Experience") {
      return [...INTERNSHIPS, ...EXPERIENCE].map((exp, i) => ({
        id: experienceItems[i].id, name: `${exp.company.replace(/[^a-zA-Z0-9 ]/g, "")}_${exp.title.replace(/[^a-zA-Z0-9 ]/g, "")}.rtf`.replace(/\s+/g, "_"), kind: "Document" as const, size: "3 KB", dateModified: exp.date || "2025", previewData: experienceItems[i],
      }));
    }

    if (p === "Shaurya Portfolio/Skills") {
      return SKILLS.flatMap((cat) =>
        cat.items.map((skill, si) => ({
          id: `skill-${cat.category}-${si}`,
          name: `${skill.skill_name}.svg`,
          kind: "Image" as const,
          size: "8 KB",
          dateModified: "2026",
          iconUrl: imageForSkill(skill.skill_name),
          previewData: { id: `skill-${cat.category}-${si}`, title: skill.skill_name, subtitle: cat.category, image: imageForSkill(skill.skill_name), kicker: "Skill", description: `${skill.skill_name} — ${cat.category} technology.` },
        }))
      );
    }

    if (p === "Shaurya Portfolio/Achievements") {
      return AMBASSADOR_ROLES.map((role, i) => ({
        id: `ach-${i}`, name: `${role.title.replace(/[^a-zA-Z0-9 ]/g, "")}.rtf`.replace(/\s+/g, "_"), kind: "Document" as const, size: "3 KB", dateModified: role.date || "2025", previewData: achievementItems[i],
      }));
    }

    if (p === "Shaurya Portfolio/Certificates") {
      return [
        { id: "edu-deg", name: "University_Degree.pdf", kind: "PDF" as const, size: "1.4 MB", dateModified: PERSONAL_INFO.education.timeline, previewData: educationItem },
        ...PERSONAL_INFO.education.certifications.map((cert, i) => ({
          id: `cert-${i}`, name: `${cert.replace(/[^a-zA-Z0-9 ]/g, "")}.pdf`.replace(/\s+/g, "_"), kind: "PDF" as const, size: "320 KB", dateModified: "2025", previewData: { id: `cert-${i}`, title: cert, subtitle: "Certification", image: getCertImage(cert), kicker: "Certificate", description: `Professional certification: ${cert}.`, meta: "Verified" },
        })),
      ];
    }

    if (p === "Shaurya Portfolio/Journey") {
      return [
        { id: "j-1", name: "Google_Ambassador.jpg", kind: "Image" as const, size: "1.8 MB", dateModified: "2024", iconUrl: "/albums/hackathons.png", previewData: { id: "j-1", title: "Google Gemini Ambassador", subtitle: "Leadership", image: "/albums/hackathons.png", kicker: "Milestone", description: "Promoting Gemini, hosting student sessions, and enabling ambassador programs on campus." } },
        { id: "j-2", name: "AWS_Builder_Lead.jpg", kind: "Image" as const, size: "2.1 MB", dateModified: "2025", iconUrl: "/albums/college_events.png", previewData: { id: "j-2", title: "AWS Builder Group Lead", subtitle: "Technical Leadership", image: "/albums/college_events.png", kicker: "Milestone", description: "Organized cloud workshops, led AWS builds, enabled cloud architecture on campus." } },
        { id: "j-3", name: "Portfolio_OS.jpg", kind: "Image" as const, size: "3.5 MB", dateModified: "2026", iconUrl: "/albums/personal_highlights.png", previewData: { id: "j-3", title: "Portfolio macOS Project", subtitle: "Engineering", image: "/albums/personal_highlights.png", kicker: "Milestone", description: "Shipped a fully functional portfolio-OS in the browser using Next.js and Zustand." } },
      ];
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
        { id: "r-about", name: "About_Shaurya.rtf", kind: "Document", size: "4 KB", dateModified: "Today", previewData: aboutItem },
        { id: "r-resume", name: "Resume.pdf", kind: "PDF", size: "123 KB", dateModified: "Today", previewData: resumeItem },
        { id: "r-edu", name: "University_Degree.pdf", kind: "PDF", size: "1.4 MB", dateModified: PERSONAL_INFO.education.timeline, previewData: educationItem },
        ...(projectItems.length > 0 ? [{ id: projectItems[0].id, name: `${projectItems[0].title.replace(/\s+/g, "_")}.app`, kind: "Application" as const, size: "45 MB", dateModified: "2026", previewData: projectItems[0] }] : []),
      ];
    }

    const files = getFilesForPath(currentPath);
    if (!searchQuery.trim()) return files;
    const q = searchQuery.toLowerCase();
    return files.filter((f) => f.name.toLowerCase().includes(q) || f.previewData.title.toLowerCase().includes(q));
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentPath, searchQuery, getFilesForPath]);

  const files = getFiles();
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
    setSelectedFile(null);
    setQuickLookOpen(false);
  }, [historyIndex]);

  const goBack = useCallback(() => {
    if (historyIndex > 0) {
      const i = historyIndex - 1;
      setHistoryIndex(i);
      setCurrentPath(pathHistory[i]);
      setSelectedFile(null);
    }
  }, [historyIndex, pathHistory]);

  const goForward = useCallback(() => {
    if (historyIndex < pathHistory.length - 1) {
      const i = historyIndex + 1;
      setHistoryIndex(i);
      setCurrentPath(pathHistory[i]);
      setSelectedFile(null);
    }
  }, [historyIndex, pathHistory]);

  const handleDoubleClick = useCallback((file: VirtualFile) => {
    if (file.kind === "Folder") {
      navigateTo([...currentPath, file.name]);
    } else if (file.kind === "PDF") {
      window.open("/resume.pdf", "_blank");
    } else if (file.kind === "Application" || file.kind === "Web Link") {
      const href = file.previewData.actions?.[0]?.href;
      if (href) window.open(href, "_blank");
    } else if (file.kind === "Contact") {
      window.open(`mailto:${SOCIALS.email}`, "_self");
    }
  }, [currentPath, navigateTo]);

  const handleSidebarClick = useCallback((id: string, label: string) => {
    if (id === "recents") navigateTo(["Recents"]);
    else if (id === "macbook") navigateTo(["Shaurya Portfolio"]);
    else navigateTo(["Shaurya Portfolio", label]);
  }, [navigateTo]);

  const isActive = useCallback((id: string, label: string) => {
    if (id === "recents") return currentPath[0] === "Recents";
    if (id === "macbook") return currentPath.length === 1 && currentPath[0] === "Shaurya Portfolio";
    return currentPath.length > 1 && currentPath[1] === label;
  }, [currentPath]);

  /* ─── Keyboard shortcuts ────────────────────────────────── */

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const tag = document.activeElement?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (e.code === "Space" && selectedFile) { e.preventDefault(); setQuickLookOpen((v) => !v); }
      if (e.code === "Escape" && quickLookOpen) { setQuickLookOpen(false); }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [selectedFile, quickLookOpen]);

  /* ─── Render ────────────────────────────────────────────── */

  return (
    <div className="flex h-full overflow-hidden text-[13px] text-neutral-800 dark:text-neutral-200 bg-[#f6f6f6] dark:bg-[#232323]" onClick={() => { setSelectedFile(null); setSearchExpanded(false); }}>

      {/* ── Sidebar ─────────────────────────────────────────── */}
      <aside className="relative flex w-[260px] min-w-[260px] shrink-0 flex-col border-r border-black/[0.08] dark:border-white/[0.08] finder-sidebar select-none transition-all duration-300">

        {/* Traffic lights — positioned in sidebar top */}
        <div className="h-[52px] flex items-center pl-[18px] gap-[7.5px] group/tl shrink-0">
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
            <div className="px-2 pb-1.5 text-[11px] font-semibold text-neutral-400 dark:text-neutral-500 tracking-wide">Favorites</div>
            {SIDEBAR_FAVORITES.map((item) => {
              const active = isActive(item.id, item.label);
              return (
                <button
                  key={item.id}
                  onClick={(e) => { e.stopPropagation(); handleSidebarClick(item.id, item.label); }}
                  className={`flex w-full items-center gap-2.5 rounded-md px-2.5 py-1.5 text-[13.5px] transition-colors cursor-default ${
                    active
                      ? "bg-[#007AFF]/[0.12] dark:bg-[#007AFF]/20 font-medium text-[#007AFF] dark:text-[#0a84ff]"
                      : "text-neutral-700 dark:text-neutral-300 hover:bg-black/[0.05] dark:hover:bg-white/[0.06]"
                  }`}
                >
                  <span className="text-[15px] leading-none shrink-0">{item.emoji}</span>
                  <span className="truncate tracking-tight">{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* Locations */}
          <div>
            <div className="px-2 pb-1.5 text-[11px] font-semibold text-neutral-400 dark:text-neutral-500 tracking-wide">Locations</div>
            <button
              onClick={(e) => { e.stopPropagation(); handleSidebarClick("macbook", ""); }}
              className={`flex w-full items-center gap-2.5 rounded-md px-2.5 py-1.5 text-[13.5px] transition-colors cursor-default ${
                isActive("macbook", "")
                  ? "bg-[#007AFF]/[0.12] dark:bg-[#007AFF]/20 font-medium text-[#007AFF] dark:text-[#0a84ff]"
                  : "text-neutral-700 dark:text-neutral-300 hover:bg-black/[0.05] dark:hover:bg-white/[0.06]"
              }`}
            >
              <HardDrive className={`w-[15px] h-[15px] shrink-0 ${isActive("macbook", "") ? "text-[#007AFF]" : "text-[#8E8E93]"}`} strokeWidth={1.8} />
              <span className="truncate">Shaurya&apos;s MacBook</span>
            </button>
          </div>
        </div>
      </aside>

      {/* ── Main Area ───────────────────────────────────────── */}
      <section className="flex min-w-0 flex-1 flex-col overflow-hidden bg-white dark:bg-[#1e1e1e]">

        {/* Toolbar — unified with titlebar, 52px */}
        <div className="handle flex h-[52px] shrink-0 items-center justify-between border-b border-black/[0.08] dark:border-white/[0.06] finder-toolbar px-4 cursor-default select-none gap-2">

          {/* Left: nav arrows */}
          <div className="flex items-center gap-0">
            <button onClick={(e) => { e.stopPropagation(); goBack(); }} disabled={historyIndex <= 0} className="p-1.5 rounded-md text-neutral-700 dark:text-neutral-300 hover:bg-black/[0.04] dark:hover:bg-white/[0.06] disabled:opacity-20 transition-colors">
              <ChevronLeft className="w-[18px] h-[18px]" strokeWidth={2.2} />
            </button>
            <button onClick={(e) => { e.stopPropagation(); goForward(); }} disabled={historyIndex >= pathHistory.length - 1} className="p-1.5 rounded-md text-neutral-700 dark:text-neutral-300 hover:bg-black/[0.04] dark:hover:bg-white/[0.06] disabled:opacity-20 transition-colors">
              <ChevronRight className="w-[18px] h-[18px]" strokeWidth={2.2} />
            </button>
          </div>

          {/* Center: folder name */}
          <div className="flex-1 flex justify-center items-center">
            <span className="text-[14px] font-semibold text-neutral-800 dark:text-neutral-200 truncate tracking-tight drop-shadow-sm">
              {folderName}
            </span>
          </div>

          {/* Right: view mode + search */}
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
            <div className="relative" onClick={(e) => e.stopPropagation()}>
              {searchExpanded ? (
                <div className="flex items-center gap-1 rounded-md border border-[#007AFF] bg-white dark:bg-[#1e1e1e] px-2 py-0.5 animate-in slide-in-from-right-2 duration-150">
                  <Search className="w-3.5 h-3.5 text-neutral-400" />
                  <input
                    autoFocus
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onBlur={() => { if (!searchQuery) setSearchExpanded(false); }}
                    placeholder="Search"
                    className="w-28 bg-transparent text-[12px] outline-none text-neutral-800 dark:text-white placeholder:text-neutral-400"
                  />
                  {searchQuery && (
                    <button onClick={() => { setSearchQuery(""); setSearchExpanded(false); }} className="text-neutral-400 hover:text-neutral-600">
                      <X className="w-3 h-3" />
                    </button>
                  )}
                </div>
              ) : (
                <button onClick={() => setSearchExpanded(true)} className="p-1.5 rounded-md text-neutral-500 dark:text-neutral-400 hover:bg-black/[0.04] dark:hover:bg-white/[0.06] transition-colors">
                  <Search className="w-4 h-4" strokeWidth={1.8} />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* ── Content + Inspector ─────────────────────────────── */}
        <div className="relative flex min-h-0 flex-1">
          <div className="min-w-0 flex-1 overflow-y-auto bg-white dark:bg-[#1e1e1e]" onClick={(e) => { e.stopPropagation(); setSelectedFile(null); }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={`${currentPath.join("/")}-${viewMode}-${searchQuery}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.1 }}
                className="h-full"
              >
                {/* Grid View */}
                {viewMode === "grid" && (
                  <div className="grid grid-cols-[repeat(auto-fill,minmax(104px,1fr))] gap-4 p-6">
                    {files.map((file) => {
                      const sel = selectedFile?.id === file.id;
                      return (
                        <div
                          key={file.id}
                          onClick={(e) => { e.stopPropagation(); setSelectedFile(file); }}
                          onDoubleClick={() => handleDoubleClick(file)}
                          className="flex flex-col items-center gap-1.5 p-2 rounded-xl cursor-default select-none group transition-all duration-200 hover:scale-[1.04]"
                        >
                          <div className={`p-2 rounded-xl transition-all duration-200 ${sel ? "bg-black/5 dark:bg-white/10 scale-[0.98] shadow-inner" : "group-hover:bg-black/5 dark:group-hover:bg-white/[0.06] group-hover:shadow-[0_8px_16px_rgba(0,0,0,0.06)] dark:group-hover:shadow-[0_8px_16px_rgba(0,0,0,0.2)]"}`}>
                            <FileIcon kind={file.kind} name={file.name} iconUrl={file.iconUrl} size="lg" />
                          </div>
                          <span className={`text-[12px] font-medium leading-tight text-center w-full line-clamp-2 rounded-[4px] px-1.5 py-[2px] transition-colors ${
                            sel ? "bg-[#007AFF] text-white shadow-sm" : "text-neutral-800 dark:text-neutral-200"
                          }`} style={{ textShadow: sel ? '0 1px 1px rgba(0,0,0,0.2)' : 'none' }}>
                            {file.name}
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
                      const sel = selectedFile?.id === file.id;
                      return (
                        <div
                          key={file.id}
                          onClick={(e) => { e.stopPropagation(); setSelectedFile(file); }}
                          onDoubleClick={() => handleDoubleClick(file)}
                          className={`flex items-center px-5 py-[3px] cursor-default select-none transition-colors ${
                            sel
                              ? "bg-[#007AFF] text-white"
                              : i % 2 === 0
                                ? "bg-white dark:bg-[#1e1e1e] hover:bg-neutral-100 dark:hover:bg-white/[0.04]"
                                : "bg-neutral-50/50 dark:bg-white/[0.015] hover:bg-neutral-100 dark:hover:bg-white/[0.04]"
                          }`}
                        >
                          <div className="flex-1 min-w-0 flex items-center gap-2">
                            <FileIcon kind={file.kind} name={file.name} iconUrl={file.iconUrl} size="sm" />
                            <span className="truncate">{file.name}</span>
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
                      {selectedFile ? (
                        <div className="flex flex-col items-center gap-3">
                          <FileIcon kind={selectedFile.kind} name={selectedFile.name} iconUrl={selectedFile.iconUrl} size="xl" />
                          <div className="text-center">
                            <div className="text-base font-semibold">{selectedFile.name}</div>
                            <div className="text-[11px] text-neutral-500 dark:text-neutral-400 mt-0.5">{selectedFile.kind} · {selectedFile.size}</div>
                          </div>
                        </div>
                      ) : (
                        <div className="text-neutral-400 dark:text-neutral-500 text-sm">Select an item to preview</div>
                      )}
                    </div>
                    <div className="border-t border-neutral-200/60 dark:border-white/[0.06] bg-[#f6f6f6] dark:bg-[#2b2b2b] px-4 py-2 flex gap-1.5 overflow-x-auto shrink-0">
                      {files.map((file) => {
                        const sel = selectedFile?.id === file.id;
                        return (
                          <div
                            key={file.id}
                            onClick={(e) => { e.stopPropagation(); setSelectedFile(file); }}
                            className={`flex flex-col items-center p-1.5 rounded-md cursor-default select-none w-14 shrink-0 transition-colors ${
                              sel ? "bg-[#007AFF]/15 ring-1 ring-[#007AFF]" : "hover:bg-black/[0.04] dark:hover:bg-white/[0.06]"
                            }`}
                          >
                            <FileIcon kind={file.kind} name={file.name} iconUrl={file.iconUrl} size="md" />
                            <span className="text-[8px] text-center truncate w-full mt-0.5">{file.name}</span>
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
                        const sel = selectedFile?.id === file.id;
                        return (
                          <div
                            key={file.id}
                            onClick={(e) => { e.stopPropagation(); setSelectedFile(file); }}
                            onDoubleClick={() => handleDoubleClick(file)}
                            className={`flex items-center justify-between px-3 py-[5px] cursor-default select-none text-[12px] transition-colors ${
                              sel ? "bg-[#007AFF] text-white" : "hover:bg-neutral-100 dark:hover:bg-white/[0.04]"
                            }`}
                          >
                            <div className="flex items-center gap-2 min-w-0">
                              <FileIcon kind={file.kind} name={file.name} iconUrl={file.iconUrl} size="sm" />
                              <span className="truncate">{file.name}</span>
                            </div>
                            {file.kind === "Folder" && <ChevronRight className={`w-3.5 h-3.5 shrink-0 ${sel ? "text-white/70" : "text-neutral-300 dark:text-neutral-600"}`} />}
                          </div>
                        );
                      })}
                    </div>
                    <div className="w-1/2 overflow-y-auto p-4">
                      {selectedFile ? (
                        <div className="flex flex-col items-center gap-3">
                          <FileIcon kind={selectedFile.kind} name={selectedFile.name} iconUrl={selectedFile.iconUrl} size="xl" />
                          <div className="text-center">
                            <div className="font-semibold">{selectedFile.name}</div>
                            <div className="text-[11px] text-neutral-500 mt-1">{selectedFile.kind}</div>
                          </div>
                          <div className="w-full border-t border-neutral-200/60 dark:border-white/[0.06] pt-3 text-[11px] space-y-1.5">
                            <div className="flex justify-between"><span className="text-neutral-400">Size</span><span>{selectedFile.size}</span></div>
                            <div className="flex justify-between"><span className="text-neutral-400">Modified</span><span>{selectedFile.dateModified}</span></div>
                            <div className="flex justify-between"><span className="text-neutral-400">Kind</span><span>{selectedFile.kind}</span></div>
                          </div>
                        </div>
                      ) : (
                        <div className="text-neutral-400 dark:text-neutral-500 text-center pt-12 text-sm">No selection</div>
                      )}
                    </div>
                  </div>
                )}

                {files.length === 0 && (
                  <div className="flex flex-col items-center justify-center h-full text-neutral-400 dark:text-neutral-500 gap-2">
                    <Folder className="w-12 h-12 opacity-30" />
                    <p className="text-sm">{searchQuery ? "No matching items" : "This folder is empty"}</p>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>


        </div>

        {/* ── Status Bar (bottom) ─────────────────────────────── */}
        <div className="flex items-center justify-between h-[24px] shrink-0 border-t border-black/[0.06] dark:border-white/[0.06] finder-toolbar px-4 text-[11px] font-medium text-neutral-500 dark:text-neutral-400 select-none cursor-default">
          <span>{files.length} item{files.length !== 1 ? "s" : ""}</span>
          <span>94.12 GB available</span>
        </div>
      </section>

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
              <div className="flex-1 overflow-auto flex items-center justify-center p-8 bg-white dark:bg-[#1e1e1e]">
                {(selectedFile.kind === "PDF" || selectedFile.previewData.kicker === "Resume" || selectedFile.previewData.kicker === "Education" || selectedFile.previewData.kicker === "Certificate") ? (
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
                ) : selectedFile.previewData.image ? (
                  <div className="max-h-full max-w-full flex items-center justify-center">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={selectedFile.previewData.image}
                      alt={selectedFile.name}
                      className="max-h-[55vh] max-w-[65vw] object-contain rounded-lg shadow-lg"
                      onError={(e) => { (e.target as HTMLImageElement).src = fallbackImage; }}
                    />
                  </div>
                ) : (
                  <div className="text-center text-neutral-400 dark:text-neutral-500">
                    <FileIcon kind={selectedFile.kind} name={selectedFile.name} size="xl" />
                    <p className="text-sm mt-4">No preview available</p>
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
