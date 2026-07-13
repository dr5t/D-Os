"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useFinderStore } from "@/stores/finder-store";
import { useWorkspaceStore } from "@/stores/workspace-store";
import { FinderSection } from "@/types";
import {
  Award,
  Briefcase,
  ChevronLeft,
  ChevronRight,
  Code,
  ExternalLink,
  FileText,
  Folder,
  GraduationCap,
  Grid,
  Image as ImageIcon,
  Link as LinkIcon,
  List,
  Mail,
  Search,
  User,
  X,
  Minus,
  Maximize2,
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
  iconUrl?: string;
  previewData: PreviewItem;
}

const fallbackImage = "/wallpaper.png";

const sidebarItems = [
  { id: "recents", label: "Recents", icon: Folder },
  { id: "about", label: "About Me", icon: User },
  { id: "education", label: "Education", icon: GraduationCap },
  { id: "experience", label: "Experience", icon: Briefcase },
  { id: "skills", label: "Skills", icon: Code },
  { id: "projects", label: "Projects", icon: Grid },
  { id: "photos", label: "Photos", icon: ImageIcon },
  { id: "resume", label: "Resume", icon: FileText },
  { id: "achievements", label: "Achievements", icon: Award },
  { id: "contact", label: "Contact", icon: Mail },
] as const;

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

const getCertImage = (cert: string) => {
  if (cert.includes("AWS")) return "/brands/aws cloud-modified.png";
  if (cert.includes("Google") || cert.includes("Gemini")) return "/brands/google-modified.png";
  if (cert.includes("CodeAlpha")) return "/brands/code alpha-modified.png";
  return "/wallpaper.png";
};

const FileIcon: React.FC<{ kind: string; name: string; iconUrl?: string; className?: string }> = ({ kind, name, iconUrl, className = "h-11 w-11" }) => {
  if (iconUrl) {
    return (
      <div className={`relative ${className} flex items-center justify-center`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={iconUrl} alt={name} className="h-[82%] w-[82%] object-contain drop-shadow-sm" />
      </div>
    );
  }

  if (kind === "Folder") {
    return (
      <div className={`relative ${className} flex items-center justify-center`}>
        <div className="w-[84%] h-[72%] bg-sky-400 dark:bg-sky-500 rounded-[4px] shadow-[0_1px_2px_rgba(0,0,0,0.15)] border-b border-sky-600 relative">
          <div className="absolute -top-1 left-1.5 w-[38%] h-[20%] bg-sky-400 dark:bg-sky-500 rounded-t-[2px]"></div>
        </div>
      </div>
    );
  }

  if (kind === "Application") {
    return (
      <div className={`relative ${className} flex items-center justify-center`}>
        <div className="w-[82%] h-[82%] rounded-[10px] bg-gradient-to-b from-neutral-200 to-neutral-300 dark:from-neutral-800 dark:to-neutral-900 border border-neutral-300/40 dark:border-neutral-700/50 flex items-center justify-center shadow-sm">
          <Grid className="w-5 h-5 text-neutral-600 dark:text-neutral-300" />
        </div>
      </div>
    );
  }

  if (kind === "PDF") {
    return (
      <div className={`relative ${className} flex flex-col items-center justify-center`}>
        <div className="w-[74%] h-[88%] bg-white dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 rounded-[2px] shadow-sm relative overflow-hidden flex flex-col justify-between">
          <div className="w-full bg-[#f44336] text-[7px] font-bold text-white text-center py-0.5 uppercase tracking-wide">PDF</div>
          <div className="flex-1 flex flex-col gap-0.5 p-1 justify-center opacity-40">
            <div className="h-[2px] bg-neutral-600 w-full rounded"></div>
            <div className="h-[2px] bg-neutral-600 w-4/5 rounded"></div>
            <div className="h-[2px] bg-neutral-600 w-5/6 rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  if (kind === "Contact") {
    return (
      <div className={`relative ${className} flex items-center justify-center`}>
        <div className="w-[82%] h-[82%] rounded-full bg-orange-100 dark:bg-orange-950/40 flex items-center justify-center text-orange-600 dark:text-orange-400 border border-orange-200/50 dark:border-orange-900/30 shadow-sm">
          <User className="w-5 h-5" />
        </div>
      </div>
    );
  }

  if (kind === "Web Link") {
    return (
      <div className={`relative ${className} flex items-center justify-center`}>
        <div className="w-[74%] h-[88%] bg-white dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 rounded-[2px] shadow-sm flex flex-col justify-between p-1">
          <div className="flex-1 flex flex-col gap-1 justify-center opacity-45">
            <div className="h-[2px] bg-neutral-500 w-full rounded"></div>
            <div className="h-[2px] bg-neutral-500 w-4/5 rounded"></div>
          </div>
          <div className="w-full text-right"><LinkIcon className="w-2.5 h-2.5 text-blue-500 inline-block" /></div>
        </div>
      </div>
    );
  }

  // Fallback: Document / RTF
  return (
    <div className={`relative ${className} flex items-center justify-center`}>
      <div className="w-[74%] h-[88%] bg-white dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 rounded-[2px] shadow-sm flex flex-col justify-between p-1">
        <div className="flex-1 flex flex-col gap-1 justify-center opacity-45">
          <div className="h-[2px] bg-neutral-500 w-full rounded"></div>
          <div className="h-[2px] bg-neutral-500 w-4/5 rounded"></div>
          <div className="h-[2px] bg-neutral-500 w-5/6 rounded"></div>
        </div>
      </div>
    </div>
  );
};

export const FinderApp: React.FC = () => {
  const {
    activeSection,
    viewModes,
    searchQuery,
    history,
    historyIndex,
    setActiveSection,
    setViewMode,
    setSearchQuery,
    navigateBack,
    navigateForward,
  } = useFinderStore();

  const { openApp, closeApp, minimizeApp, maximizeApp } = useWorkspaceStore();
  const [preview, setPreview] = React.useState<PreviewItem | null>(null);

  const activeLabel = sidebarItems.find((item) => item.id === activeSection)?.label ?? "Finder";
  const currentViewMode = viewModes[activeSection] || "grid";

  // Data definitions
  const projectItems: PreviewItem[] = PROJECTS.map((project, index) => ({
    id: `project-${index}`,
    title: project.title,
    subtitle: project.techStack?.join(" • ") ?? "Project",
    image: project.image,
    imageStyle: { filter: `hue-rotate(${index * 45}deg) saturate(1.2)` },
    kicker: "Project",
    description: project.details ?? project.description,
    meta: project.featured ? "Featured Build" : "Portfolio Build",
    bullets: [
      project.description,
      `Stack: ${project.techStack?.join(", ") ?? "Modern web stack"}`,
      "Designed as a polished, production-facing experience.",
    ],
    actions: [
      { label: "Open Project", href: project.link },
      { label: "Source Code", href: project.github },
    ],
  }));

  const achievementItems: PreviewItem[] = AMBASSADOR_ROLES.map((role, index) => ({
    id: `achievement-${index}`,
    title: role.title,
    subtitle: role.company,
    image: role.icon || imageForCompany(role.company),
    kicker: "Achievement",
    description: role.description,
    meta: role.date || "Campus Leadership",
    bullets: [
      "Brand representation and student outreach.",
      "Community activation, awareness, and peer enablement.",
      "Impact through workshops, campaigns, and participation drives.",
    ],
  }));

  const experienceItems: PreviewItem[] = [...INTERNSHIPS, ...EXPERIENCE].map((item, index) => {
    const meta = "date" in item && typeof item.date === "string" ? item.date : "Internship";
    return {
      id: `experience-${index}`,
      title: item.title,
      subtitle: item.company,
      image: item.icon,
      kicker: index < INTERNSHIPS.length ? "Work Experience" : "Hackathon",
      description: item.description,
      meta,
      bullets: [
        "Hands-on practical work across modern development workflows.",
        "Collaboration, delivery, and technical learning under real constraints.",
      ],
    };
  });

  const educationItem: PreviewItem = {
    id: "education-main",
    title: PERSONAL_INFO.education.university,
    subtitle: PERSONAL_INFO.education.degree,
    image: "/certifications/uu-logo.png",
    kicker: "Education",
    description: `${PERSONAL_INFO.education.degree}, focused on software engineering, web development, databases, and modern system architecture.`,
    meta: PERSONAL_INFO.education.timeline,
    bullets: PERSONAL_INFO.education.courses,
  };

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
      { label: "Contact Email", href: `mailto:${SOCIALS.email}` },
    ],
  };

  const resumeItem: PreviewItem = {
    id: "resume-main",
    title: "Shaurya_Tiwari_Resume.pdf",
    subtitle: PERSONAL_INFO.subtitle,
    image: "/icons/notes.png",
    kicker: "Resume",
    description: "A compact professional summary covering education, internships, leadership roles, projects, and contact channels.",
    meta: "PDF document",
    bullets: ["Full-stack developer", "Google Gemini Campus Ambassador", "AWS Builder Group Lead"],
    actions: [
      { label: "View Resume", href: "/resume.pdf" },
      { label: "Download", href: "/resume.pdf", download: "Shaurya_Tiwari_Resume.pdf" }
    ],
  };

  const stats = [
    { title: "Experience", body: "Internships, hackathons, and campus leadership.", image: "https://img.icons8.com/color/512/briefcase.png" },
    { title: "Achievements", body: `${AMBASSADOR_ROLES.length}+ ambassador and community roles.`, image: "https://img.icons8.com/color/512/trophy.png" },
    { title: "Projects", body: `${PROJECTS.length} shipped portfolio projects.`, image: "https://img.icons8.com/color/512/code.png" },
    { title: "Location", body: PERSONAL_INFO.address, image: "https://img.icons8.com/color/512/marker.png" },
  ];

  // Helper to map active section to virtual file structure
  const getSectionFiles = (): VirtualFile[] => {
    let list: VirtualFile[] = [];

    switch (activeSection) {
      case "about":
        list = [
          {
            id: "about-main",
            name: "About_Shaurya.rtf",
            kind: "Document",
            size: "4 KB",
            dateModified: "Jul 13, 2026",
            previewData: aboutItem,
          },
          ...stats.map((stat): VirtualFile => ({
            id: `stat-${stat.title}`,
            name: `${stat.title}.rtf`,
            kind: "Document",
            size: "2 KB",
            dateModified: "Jul 13, 2026",
            previewData: {
              id: `stat-${stat.title}`,
              title: stat.title,
              subtitle: "Quick Stat",
              image: stat.image,
              kicker: "Profile",
              description: stat.body,
              meta: stat.body,
              bullets: [stat.body],
            },
          })),
        ];
        break;

      case "projects":
        list = projectItems.map((proj): VirtualFile => ({
          id: proj.id,
          name: `${proj.title.replace(/\s+/g, "_")}.app`,
          kind: "Application",
          size: "45 MB",
          dateModified: "2026",
          iconUrl: proj.image.startsWith("http") ? proj.image : undefined,
          previewData: proj,
        }));
        break;

      case "education":
        list = [
          {
            id: "education-main",
            name: "University_Degree.pdf",
            kind: "PDF",
            size: "1.4 MB",
            dateModified: PERSONAL_INFO.education.timeline,
            previewData: educationItem,
          },
          ...PERSONAL_INFO.education.certifications.map((cert, idx): VirtualFile => ({
            id: `cert-${idx}`,
            name: `${cert.replace(/[^a-zA-Z0-9]/g, "_")}.pdf`,
            kind: "PDF",
            size: "320 KB",
            dateModified: "2025",
            previewData: {
              id: `cert-${idx}`,
              title: cert,
              subtitle: "Professional Certification",
              image: getCertImage(cert),
              kicker: "Education",
              description: `Professional certification in ${cert}.`,
              meta: "Verified Certification",
            },
          })),
        ];
        break;

      case "experience":
        list = [...INTERNSHIPS, ...EXPERIENCE].map((exp, idx): VirtualFile => {
          const item = experienceItems[idx];
          return {
            id: item.id,
            name: `${exp.company.replace(/[^a-zA-Z0-9]/g, "_")}_${exp.title.replace(/[^a-zA-Z0-9]/g, "_")}.rtf`,
            kind: "Document",
            size: "5 KB",
            dateModified: "2025",
            previewData: item,
          };
        });
        break;

      case "skills":
        list = SKILLS.flatMap((category) =>
          category.items.map((skill): VirtualFile => {
            const skillLower = skill.skill_name.toLowerCase();
            const matchingProjects = PROJECTS.filter(p => p.techStack?.some(t => t.toLowerCase().includes(skillLower) || skillLower.includes(t.toLowerCase())));
            const projectBullets = matchingProjects.length > 0 
              ? matchingProjects.map(p => `Used in project: ${p.title}`)
              : ["Used in various academic/personal builds."];
            
            return {
              id: `skill-${skill.skill_name}`,
              name: `${skill.skill_name}.skill`,
              kind: "Document",
              size: "1 KB",
              dateModified: "2026",
              iconUrl: imageForSkill(skill.skill_name),
              previewData: {
                id: `skill-${skill.skill_name}`,
                title: skill.skill_name,
                subtitle: category.category,
                image: imageForSkill(skill.skill_name),
                kicker: `Skill (${category.category})`,
                description: `Proficiency level: ${skill.level ?? 85}%.`,
                meta: `${skill.level ?? 85}% Proficiency`,
                bullets: projectBullets,
                actions: matchingProjects.map(p => ({
                  label: `View ${p.title}`,
                  href: p.github || p.link
                }))
              }
            };
          })
        );
        break;

      case "photos":
        list = [
          { id: "album-hackathons", name: "Hackathons_Album.jpg", kind: "Image", size: "2.4 MB", dateModified: "2025", iconUrl: "/albums/hackathons.png", previewData: { id: "album-hackathons", title: "Hackathons", subtitle: "6 items", image: "/albums/hackathons.png", kicker: "Photo Album", description: "Hackathon project building, team collabs, and prototypes." } },
          { id: "album-college", name: "College_Events.jpg", kind: "Image", size: "4.1 MB", dateModified: "2026", iconUrl: "/albums/college_events.png", previewData: { id: "album-college", title: "College Events", subtitle: "8 items", image: "/albums/college_events.png", kicker: "Photo Album", description: "Campus presentations, tech drives, and ambassador workshops." } },
          { id: "album-esports", name: "Esports_Tournaments.jpg", kind: "Image", size: "1.8 MB", dateModified: "2025", iconUrl: "/albums/esports.png", previewData: { id: "album-esports", title: "Esports Tournaments", subtitle: "10 items", image: "/albums/esports.png", kicker: "Photo Album", description: "Gaming tournaments, team leadership, and competitive matches." } },
          { id: "album-certificates", name: "Certificates_Album.jpg", kind: "Image", size: "3.2 MB", dateModified: "2026", iconUrl: "/albums/certificates.png", previewData: { id: "album-certificates", title: "Certificates", subtitle: "12 items", image: "/albums/certificates.png", kicker: "Photo Album", description: "Academic awards, course certificates, and event honors." } }
        ];
        break;

      case "resume":
        list = [
          {
            id: "resume-main",
            name: "Shaurya_Tiwari_Resume.pdf",
            kind: "PDF",
            size: "123 KB",
            dateModified: "Jul 13, 2026",
            previewData: resumeItem,
          }
        ];
        break;

      case "achievements":
        list = AMBASSADOR_ROLES.map((role, idx): VirtualFile => ({
          id: `achievement-${idx}`,
          name: `${role.title.replace(/[^a-zA-Z0-9]/g, "_")}.rtf`,
          kind: "Document",
          size: "3 KB",
          dateModified: role.date || "2025",
          previewData: achievementItems[idx],
        }));
        break;

      case "contact":
        list = [
          {
            id: "contact-email",
            name: "Email_Shaurya.contact",
            kind: "Contact",
            size: "1 KB",
            dateModified: "Jul 13, 2026",
            previewData: { id: "contact-email", title: SOCIALS.email, subtitle: "Email", image: "/icons/mail.png", kicker: "Contact", description: "Primary email for project, internship, and collaboration inquiries.", actions: [{ label: "Send Email", href: `mailto:${SOCIALS.email}` }] }
          },
          {
            id: "contact-github",
            name: "GitHub_Profile.webloc",
            kind: "Web Link",
            size: "1 KB",
            dateModified: "Jul 13, 2026",
            iconUrl: "/icons/github.png",
            previewData: { id: "contact-github", title: "GitHub Profile", subtitle: "@dr5t", image: "/icons/github.png", kicker: "Web Link", description: "Source code, experiments, and shipped repositories.", actions: [{ label: "Open GitHub", href: SOCIALS.github }] }
          },
          {
            id: "contact-linkedin",
            name: "LinkedIn_Profile.webloc",
            kind: "Web Link",
            size: "1 KB",
            dateModified: "Jul 13, 2026",
            iconUrl: "/icons/linkedin.png",
            previewData: { id: "contact-linkedin", title: "LinkedIn Profile", subtitle: "Professional network", image: "/icons/linkedin.png", kicker: "Web Link", description: "Professional updates, roles, and connection channel.", actions: [{ label: "Open LinkedIn", href: SOCIALS.linkedin }] }
          }
        ];
        break;

      case "recents":
      default:
        list = [
          { id: "about-main", name: "About_Shaurya.rtf", kind: "Document", size: "4 KB", dateModified: "Jul 13, 2026", previewData: aboutItem },
          { id: "resume-main", name: "Shaurya_Tiwari_Resume.pdf", kind: "PDF", size: "123 KB", dateModified: "Jul 13, 2026", previewData: resumeItem },
          { id: "education-main", name: "University_Degree.pdf", kind: "PDF", size: "1.4 MB", dateModified: PERSONAL_INFO.education.timeline, previewData: educationItem },
          { id: projectItems[0].id, name: `${projectItems[0].title.replace(/\s+/g, "_")}.app`, kind: "Application", size: "45 MB", dateModified: "2026", iconUrl: projectItems[0].image.startsWith("http") ? projectItems[0].image : undefined, previewData: projectItems[0] },
          { id: "contact-email", name: "Email_Shaurya.contact", kind: "Contact", size: "1 KB", dateModified: "Jul 13, 2026", previewData: { id: "contact-email", title: SOCIALS.email, subtitle: "Email", image: "/icons/mail.png", kicker: "Contact", description: "Primary email for project, internship, and collaboration inquiries.", actions: [{ label: "Send Email", href: `mailto:${SOCIALS.email}` }] } }
        ];
        break;
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return list.filter(f => f.name.toLowerCase().includes(q) || f.previewData.description.toLowerCase().includes(q) || f.previewData.title.toLowerCase().includes(q));
    }

    return list;
  };

  const files = getSectionFiles();

  // Double click handler
  const handleDoubleClick = (file: VirtualFile) => {
    if (file.kind === "Application") {
      const act = file.previewData.actions?.[0];
      if (act?.href) window.open(act.href, "_blank");
    } else if (file.kind === "PDF") {
      window.open("/resume.pdf", "_blank");
    } else if (file.kind === "Contact") {
      window.open(`mailto:${SOCIALS.email}`, "_self");
    } else if (file.kind === "Web Link") {
      const act = file.previewData.actions?.[0];
      if (act?.href) window.open(act.href, "_blank");
    } else if (file.kind === "Image") {
      openApp("photos");
    }
  };

  return (
    <div 
      className="flex h-full overflow-hidden bg-white dark:bg-[#0f1115] text-xs text-neutral-800 dark:text-white" 
      onClick={() => setPreview(null)}
      onContextMenu={(e) => { e.stopPropagation(); e.preventDefault(); }}
    >
      {/* Sidebar - integrated directly as part of window */}
      <aside className="relative flex w-[220px] min-w-[220px] shrink-0 flex-col justify-between border-r border-neutral-200/50 dark:border-white/5 bg-neutral-100/60 dark:bg-[#16181f]/65 backdrop-blur-md select-none pt-12 pb-3">
        {/* Traffic Lights inside sidebar header (Sonoma Native) */}
        <div className="absolute top-[14px] left-4 flex items-center gap-2 group/traffic z-20">
          <button
            onClick={(e) => { e.stopPropagation(); closeApp("finder"); }}
            className="w-3 h-3 rounded-full bg-[#ff5f56] hover:bg-[#ff5f56] flex items-center justify-center text-rose-950 font-bold border border-[#e0443e] cursor-pointer"
          >
            <X className="w-1.5 h-1.5 opacity-0 group-hover/traffic:opacity-100 transition-opacity text-black/70" />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); minimizeApp("finder"); }}
            className="w-3 h-3 rounded-full bg-[#ffbd2e] hover:bg-[#ffbd2e] flex items-center justify-center text-amber-950 font-bold border border-[#dea123] cursor-pointer"
          >
            <Minus className="w-1.5 h-1.5 opacity-0 group-hover/traffic:opacity-100 transition-opacity text-black/70" />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); maximizeApp("finder"); }}
            className="w-3 h-3 rounded-full bg-[#27c93f] hover:bg-[#27c93f] flex items-center justify-center text-emerald-950 font-bold border border-[#1aab29] cursor-pointer"
          >
            <Maximize2 className="w-1.5 h-1.5 opacity-0 group-hover/traffic:opacity-100 transition-opacity text-black/70" />
          </button>
        </div>

        <div className="px-3">
          <div className="px-2 pb-2 text-[10px] font-bold uppercase tracking-[0.14em] text-neutral-400/80 dark:text-white/30">Favorites</div>
          <div className="space-y-[2px]">
            {sidebarItems.map((item) => {
              const Icon = item.icon;
              const selected = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveSection(item.id as FinderSection);
                    setPreview(null);
                  }}
                  className={`flex w-full items-center gap-2.5 rounded-[6px] px-2.5 py-1.5 text-left text-[13px] transition duration-150 ${
                    selected
                      ? "bg-neutral-300/60 dark:bg-white/10 text-neutral-900 dark:text-white font-medium"
                      : "text-neutral-600 dark:text-white/55 hover:bg-neutral-200/50 dark:hover:bg-white/5 hover:text-neutral-900 dark:hover:text-white"
                  }`}
                >
                  <Icon className={`h-4.5 w-4.5 shrink-0 ${selected ? "text-[#007aff]" : "text-neutral-500/70 dark:text-white/35"}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="text-[10px] text-neutral-500/60 dark:text-white/20 text-center select-none">
          Mac HD • 84 GB free
        </div>
      </aside>

      {/* Main Content Area */}
      <section className="flex min-w-0 flex-1 flex-col overflow-hidden bg-white dark:bg-[#0f1115]">
        {/* Unified Toolbar (Continuity with Sidebar) */}
        <div className="handle flex h-11 shrink-0 items-center justify-between gap-5 border-b border-neutral-200/40 dark:border-white/5 bg-neutral-50/80 dark:bg-[#16181f]/65 backdrop-blur-md px-4 cursor-default select-none">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-0.5">
              <button 
                onClick={(e) => { e.stopPropagation(); navigateBack(); }} 
                disabled={historyIndex <= 0} 
                className="rounded p-1 text-neutral-800 dark:text-white/80 hover:bg-neutral-200/50 dark:hover:bg-white/5 disabled:opacity-25"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button 
                onClick={(e) => { e.stopPropagation(); navigateForward(); }} 
                disabled={historyIndex >= history.length - 1} 
                className="rounded p-1 text-neutral-800 dark:text-white/80 hover:bg-neutral-200/50 dark:hover:bg-white/5 disabled:opacity-25"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
            <div className="text-[13px] font-semibold text-neutral-700 dark:text-white/70">
              {activeLabel}
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* macOS Segmented view toggle */}
            <div className="flex rounded-md bg-neutral-200/50 dark:bg-white/[0.06] p-0.5 border border-neutral-300/10 dark:border-white/[0.02]">
              <button 
                onClick={(e) => { e.stopPropagation(); setViewMode("grid"); }} 
                className={`rounded-[4px] p-1 transition-all ${currentViewMode === "grid" ? "bg-white dark:bg-white/12 shadow-[0_1px_3px_rgba(0,0,0,0.1)] text-neutral-800 dark:text-white" : "text-neutral-500 dark:text-white/40 hover:text-neutral-800 dark:hover:text-white"}`}
              >
                <Grid className="h-3.5 w-3.5" />
              </button>
              <button 
                onClick={(e) => { e.stopPropagation(); setViewMode("list"); }} 
                className={`rounded-[4px] p-1 transition-all ${currentViewMode === "list" ? "bg-white dark:bg-white/12 shadow-[0_1px_3px_rgba(0,0,0,0.1)] text-neutral-800 dark:text-white" : "text-neutral-500 dark:text-white/40 hover:text-neutral-800 dark:hover:text-white"}`}
              >
                <List className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* macOS Native Search input */}
            <div className="relative">
              <Search className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-neutral-400 dark:text-white/30" />
              <input
                value={searchQuery}
                onClick={(e) => e.stopPropagation()}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search"
                className="h-6 w-32 rounded-[6px] border border-neutral-300/40 dark:border-white/10 bg-neutral-200/40 dark:bg-white/[0.04] pl-8 pr-2.5 text-[11px] text-neutral-800 dark:text-white placeholder-neutral-450 dark:placeholder-white/30 outline-none transition-all duration-150 focus:w-40 focus:bg-white dark:focus:bg-[#0f1115] focus:border-blue-500 dark:focus:border-blue-500"
              />
            </div>
          </div>
        </div>

        {/* Directory File Canvas */}
        <div className="relative flex min-h-0 flex-1">
          <div className="min-w-0 flex-1 overflow-y-auto p-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeSection}-${searchQuery ? "search" : "section"}-${currentViewMode}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
                className="h-full"
              >
                {currentViewMode === "grid" ? (
                  <div className="grid grid-cols-[repeat(auto-fill,minmax(88px,1fr))] gap-2">
                    {files.map((file) => {
                      const isSelected = preview?.id === file.id;
                      return (
                        <div
                          key={file.id}
                          onClick={(e) => {
                            e.stopPropagation();
                            setPreview(file.previewData);
                          }}
                          onDoubleClick={() => handleDoubleClick(file)}
                          className="flex flex-col items-center gap-1.5 p-2 rounded-[6px] cursor-default select-none text-center group w-20 h-22"
                        >
                          <div className={`relative flex items-center justify-center p-1 rounded-lg ${isSelected ? "bg-black/5 dark:bg-white/10" : "group-hover:bg-black/[0.04] dark:group-hover:bg-white/5"} transition-colors`}>
                            <FileIcon kind={file.kind} name={file.name} iconUrl={file.iconUrl} className="w-12 h-12" />
                          </div>
                          <span className={`text-[11px] leading-tight font-medium max-w-[80px] line-clamp-2 px-1 py-[1px] rounded-[4px] select-none ${
                            isSelected 
                              ? "bg-[#007aff] text-white" 
                              : "text-neutral-800 dark:text-white/90"
                          }`}>
                            {file.name}
                          </span>
                        </div>
                      );
                    })}
                    {files.length === 0 && (
                      <div className="p-4 text-sm text-neutral-500 dark:text-white/40">No items match your search.</div>
                    )}
                  </div>
                ) : (
                  <table className="w-full text-left text-[11px] select-none cursor-default">
                    <thead>
                      <tr className="border-b border-neutral-200/50 dark:border-white/5 text-neutral-400 dark:text-white/30 text-[10px] font-medium uppercase tracking-wide">
                        <th className="py-1.5 px-3">Name</th>
                        <th className="py-1.5 px-3">Kind</th>
                        <th className="py-1.5 px-3">Size</th>
                      </tr>
                    </thead>
                    <tbody>
                      {files.map((file) => {
                        const isSelected = preview?.id === file.id;
                        return (
                          <tr
                            key={file.id}
                            onClick={(e) => {
                              e.stopPropagation();
                              setPreview(file.previewData);
                            }}
                            onDoubleClick={() => handleDoubleClick(file)}
                            className={`transition-colors ${
                              isSelected
                                ? "bg-[#007aff] text-white"
                                : "text-neutral-800 dark:text-white/80 hover:bg-neutral-100 dark:hover:bg-white/5"
                            }`}
                          >
                            <td className="py-1.5 px-3 flex items-center gap-2 font-medium">
                              <FileIcon kind={file.kind} name={file.name} iconUrl={file.iconUrl} className="w-4 h-4" />
                              <span>{file.name}</span>
                            </td>
                            <td className={`py-1.5 px-3 ${isSelected ? "text-white/85" : "text-neutral-500 dark:text-white/40"}`}>{file.kind}</td>
                            <td className={`py-1.5 px-3 ${isSelected ? "text-white/85" : "text-neutral-500 dark:text-white/40"}`}>{file.size || "--"}</td>
                          </tr>
                        );
                      })}
                      {files.length === 0 && (
                        <tr>
                          <td colSpan={3} className="p-4 text-center text-sm text-neutral-500 dark:text-white/40">No items match your search.</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Dynamic Preview Inspector Panel (macOS Native design) */}
          <PreviewPanel item={preview} onClose={() => setPreview(null)} />
        </div>
      </section>
    </div>
  );
};

const PreviewPanel = ({ item, onClose }: { item: PreviewItem | null; onClose: () => void }) => (
  <AnimatePresence>
    {item && (
      <motion.aside
        initial={{ width: 0, opacity: 0 }}
        animate={{ width: 300, opacity: 1 }}
        exit={{ width: 0, opacity: 0 }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="h-full shrink-0 border-l border-neutral-200/50 dark:border-white/5 bg-neutral-50/50 dark:bg-neutral-900/40 backdrop-blur-md flex flex-col overflow-hidden shadow-[-10px_0_30px_rgba(0,0,0,0.05)] dark:shadow-none"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-4 pb-2 flex items-center justify-between border-b border-neutral-200/40 dark:border-white/5 bg-neutral-100/40 dark:bg-white/[0.02]">
          <div className="text-[10px] font-bold uppercase tracking-wider text-neutral-500 dark:text-white/30">Information</div>
          <button 
            onClick={onClose} 
            className="rounded-full p-1 text-neutral-500 dark:text-white/40 hover:bg-neutral-200 dark:hover:bg-white/10 hover:text-neutral-900 dark:hover:text-white transition"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-6">
          {/* File large thumbnail */}
          <div className="flex justify-center p-4 rounded-xl bg-neutral-200/30 dark:bg-white/[0.02] border border-neutral-200/50 dark:border-white/[0.04] aspect-video relative overflow-hidden">
            {item.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img 
                src={item.image} 
                alt={item.title} 
                className="max-h-full max-w-full object-contain drop-shadow-md rounded"
                style={item.imageStyle}
                onError={(e) => {
                  (e.target as HTMLImageElement).src = fallbackImage;
                }}
              />
            ) : (
              <ImageIcon className="w-10 h-10 text-neutral-400" />
            )}
          </div>

          {/* File details */}
          <div className="space-y-4">
            <div>
              <div className="text-[10px] font-bold uppercase tracking-wider text-[#007aff] dark:text-sky-400">{item.kicker}</div>
              <h2 className="text-xl font-bold leading-tight text-neutral-850 dark:text-white mt-1 break-words">{item.title}</h2>
              <p className="text-xs font-semibold text-neutral-500 dark:text-white/50 mt-1">{item.subtitle}</p>
            </div>

            <div className="border-t border-neutral-200/60 dark:border-white/5 pt-4 space-y-2.5">
              <div className="flex justify-between text-[11px]">
                <span className="text-neutral-500 dark:text-white/40">Kind:</span>
                <span className="font-medium text-neutral-800 dark:text-white/80">{item.kicker}</span>
              </div>
              {item.meta && (
                <div className="flex justify-between text-[11px]">
                  <span className="text-neutral-500 dark:text-white/40">Info:</span>
                  <span className="font-medium text-neutral-800 dark:text-white/80 truncate max-w-[180px]">{item.meta}</span>
                </div>
              )}
            </div>

            <div className="border-t border-neutral-200/60 dark:border-white/5 pt-4">
              <p className="text-[13px] leading-relaxed text-neutral-600 dark:text-neutral-350">{item.description}</p>
            </div>

            {item.bullets && (
              <div className="border-t border-neutral-200/60 dark:border-white/5 pt-4 space-y-2">
                <div className="text-[10px] font-bold uppercase tracking-wider text-neutral-500 dark:text-white/30">Highlights</div>
                {item.bullets.map((bullet, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-[12px] leading-relaxed text-neutral-600 dark:text-neutral-350">
                    <div className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#007aff]" />
                    <span>{bullet}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Action Panel */}
        {item.actions && item.actions.length > 0 && (
          <div className="p-4 border-t border-neutral-200/50 dark:border-white/5 bg-neutral-100/40 dark:bg-white/[0.02] flex flex-col gap-2">
            {item.actions.map((action, idx) => {
              const isPrimary = idx === 0;
              return action.href ? (
                <a
                  key={action.label}
                  href={action.href}
                  download={action.download}
                  target={action.href.startsWith("mailto:") || action.download ? undefined : "_blank"}
                  rel="noreferrer"
                  className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-[12px] font-medium shadow-sm transition ${
                    isPrimary 
                      ? "bg-[#007aff] hover:bg-blue-600 text-white" 
                      : "bg-neutral-200 hover:bg-neutral-300 dark:bg-white/10 dark:hover:bg-white/15 text-neutral-800 dark:text-white"
                  }`}
                >
                  <span>{action.label}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              ) : (
                <button
                  key={action.label}
                  onClick={action.onClick}
                  className="flex items-center justify-center gap-1.5 rounded-lg py-2 text-[12px] font-medium bg-neutral-200 hover:bg-neutral-300 dark:bg-white/10 dark:hover:bg-white/15 text-neutral-800 dark:text-white transition shadow-sm"
                >
                  <span>{action.label}</span>
                  <LinkIcon className="h-3.5 w-3.5" />
                </button>
              );
            })}
          </div>
        )}
      </motion.aside>
    )}
  </AnimatePresence>
);

export default FinderApp;
