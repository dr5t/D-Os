"use client";

import React from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useFinderStore } from "@/stores/finder-store";
import { useWorkspaceStore } from "@/stores/workspace-store";
import { FinderSection } from "@/types";
import {
  Award,
  Briefcase,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Code,
  ExternalLink,
  FileText,
  Folder,
  GraduationCap,
  Grid,
  Image as ImageIcon,
  Info,
  Link as LinkIcon,
  List,
  Mail,
  MapPin,
  Search,
  Sparkles,
  User,
  X,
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

const fallbackImage = "/wallpaper.png";

const sidebarItems = [
  { id: "recents", label: "Recents", icon: Folder },
  { id: "about", label: "About Me", icon: User },
  { id: "education", label: "Education", icon: GraduationCap },
  { id: "experience", label: "Experience", icon: Briefcase },
  { id: "skills", label: "Skills", icon: Code },
  { id: "projects", label: "Projects-dr5t", icon: Grid },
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

const VisualImage = ({
  src,
  alt,
  className = "",
  imgClassName = "object-cover",
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
}) => {
  const [failed, setFailed] = React.useState(false);
  const source = failed ? fallbackImage : src;

  if (source.startsWith("/")) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <Image src={source} alt={alt} fill sizes="420px" className={imgClassName} onError={() => setFailed(true)} unoptimized />
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden ${className}`} style={style}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={source} alt={alt} onError={() => setFailed(true)} className={`h-full w-full ${imgClassName}`} />
    </div>
  );
};

const FinderCard = ({ item, onSelect, onContextMenu, children, className = "", transparent = false }: { item: PreviewItem; onSelect: (item: PreviewItem) => void; onContextMenu?: (e: React.MouseEvent, item: PreviewItem) => void; children: React.ReactNode; className?: string; transparent?: boolean; }) => (
  <motion.button
    type="button"
    whileHover={transparent ? {} : { y: -2 }}
    whileTap={{ y: 0 }}
    transition={{ type: "spring", stiffness: 360, damping: 28 }}
    onClick={() => onSelect(item)}
    onContextMenu={(e) => onContextMenu?.(e, item)}
    className={`group cursor-pointer overflow-hidden text-left transition duration-200 ${
      transparent
        ? "rounded-xl border border-transparent bg-transparent hover:bg-white/10 focus:bg-white/15"
        : "rounded-2xl border border-white/10 bg-white/[0.055] shadow-[0_14px_34px_rgba(0,0,0,0.24)] hover:border-sky-300/35 hover:bg-white/[0.085] hover:shadow-[0_18px_46px_rgba(56,189,248,0.13)]"
    } ${className}`}
  >
    {children}
  </motion.button>
);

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
  const openApp = useWorkspaceStore((state) => state.openApp);
  const [preview, setPreview] = React.useState<PreviewItem | null>(null);
  const [contextMenu, setContextMenu] = React.useState<{ x: number; y: number; item: PreviewItem } | null>(null);

  const handleCloseContextMenu = () => setContextMenu(null);

  const activeLabel = sidebarItems.find((item) => item.id === activeSection)?.label ?? "Finder";
  const currentViewMode = viewModes[activeSection] || "grid";

  const projectItems: PreviewItem[] = PROJECTS.map((project, index) => ({
    id: `project-${index}`,
    title: project.title,
    subtitle: project.techStack?.join(" • ") ?? "Project",
    image: project.image,
    imageStyle: { filter: `hue-rotate(${index * 45}deg) saturate(1.2)` },
    kicker: "Project",
    description: project.details ?? project.description,
    meta: project.featured ? "Featured build" : "Portfolio build",
    bullets: [
      project.description,
      `Stack: ${project.techStack?.join(", ") ?? "Modern web stack"}`,
      "Designed as a polished, production-facing experience.",
    ],
    actions: [
      { label: "Open Project", href: project.link },
      { label: "Source", href: project.github },
    ],
  }));

  const achievementItems: PreviewItem[] = AMBASSADOR_ROLES.map((role, index) => ({
    id: `achievement-${index}`,
    title: role.title,
    subtitle: role.company,
    image: role.icon || imageForCompany(role.company),
    kicker: "Achievement",
    description: role.description,
    meta: role.date || "Campus leadership",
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
      { label: "Contact", href: `mailto:${SOCIALS.email}` },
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

  const renderSearchResults = () => {
    const query = searchQuery.toLowerCase();
    const matches = [...projectItems, ...achievementItems, ...experienceItems, educationItem, aboutItem, resumeItem].filter((item) =>
      `${item.title} ${item.subtitle} ${item.description}`.toLowerCase().includes(query)
    );

    return (
      <FinderGrid>
        {matches.map((item) => (
          <FinderCard key={item.id} item={item} onSelect={setPreview} onContextMenu={(e, itm) => { e.preventDefault(); e.stopPropagation(); setContextMenu({x: e.clientX, y: e.clientY, item: itm}); }} transparent={true}>
            <SmallFinderTile item={item} />
          </FinderCard>
        ))}
        {matches.length === 0 && <div className="p-4 text-sm text-white/52">No Finder items match your search.</div>}
      </FinderGrid>
    );
  };

  const renderSection = () => {
    if (searchQuery.trim()) return renderSearchResults();

    switch (activeSection) {
      case "about":
        return <AboutFinder item={aboutItem} onSelect={setPreview} viewMode={currentViewMode} />;
      case "education":
        return <EducationFinder item={educationItem} onSelect={setPreview} viewMode={currentViewMode} />;
      case "experience":
        return <TimelineFinder items={experienceItems} onSelect={setPreview} viewMode={currentViewMode} />;
      case "skills":
        return <SkillsFinder onSelect={setPreview} viewMode={currentViewMode} />;
      case "projects":
        return <ProjectsFinder items={projectItems} onSelect={setPreview} viewMode={currentViewMode} />;
      case "photos":
        return <PhotosFinder onSelect={setPreview} openPhotos={() => openApp("photos")} viewMode={currentViewMode} />;
      case "resume":
        return <ResumeFinder item={resumeItem} onSelect={setPreview} viewMode={currentViewMode} />;
      case "achievements":
        return <AchievementsFinder items={achievementItems} onSelect={setPreview} viewMode={currentViewMode} />;
      case "contact":
        return <ContactFinder onSelect={setPreview} viewMode={currentViewMode} />;
      case "recents":
      default:
        return (
          <FinderGrid minCardWidth={90}>
            {[aboutItem, projectItems[0], projectItems[1], achievementItems[0], educationItem, resumeItem].map((item) => (
              <FinderCard key={item.id} item={item} onSelect={setPreview} onContextMenu={(e, itm) => { e.preventDefault(); e.stopPropagation(); setContextMenu({x: e.clientX, y: e.clientY, item: itm}); }} transparent={true} className="w-full">
                <SmallFinderTile item={item} />
              </FinderCard>
            ))}
          </FinderGrid>
        );
    }
  };

  return (
    <div 
      className="flex h-full overflow-hidden bg-[#0f1115] text-xs text-white" 
      onClick={handleCloseContextMenu}
      onContextMenu={(e) => { e.stopPropagation(); e.preventDefault(); }}
    >
      <aside className="flex w-[240px] min-w-[240px] shrink-0 flex-col justify-between border-r border-white/10 bg-[#16181f] p-3 select-none">
        <div>
          <div className="px-2 pb-2 text-[10px] font-bold uppercase tracking-[0.14em] text-white/38">Favorites</div>
          <div className="space-y-1">
            {sidebarItems.map((item) => {
              const Icon = item.icon;
              const selected = activeSection === item.id;
              return (
                <motion.button
                  key={item.id}
                  whileHover={{ x: 2 }}
                  transition={{ duration: 0.2 }}
                  onClick={() => {
                    setActiveSection(item.id as FinderSection);
                    setPreview(null);
                  }}
                  className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left transition duration-200 ${
                    selected
                      ? "bg-white/14 text-white shadow-[0_0_24px_rgba(125,211,252,0.16),inset_0_1px_0_rgba(255,255,255,0.16)] backdrop-blur-xl"
                      : "text-white/58 hover:bg-white/[0.08] hover:text-white/86"
                  }`}
                >
                  <Icon className={`h-4 w-4 ${selected ? "text-sky-300" : "text-white/46"}`} />
                  <span className="font-semibold">{item.label}</span>
                </motion.button>
              );
            })}
          </div>
        </div>

        <div className="rounded-xl border border-white/8 bg-white/[0.04] p-3 text-[10px] leading-relaxed text-white/44">
          Mac HD<br />
          84 GB free / 512 GB
        </div>
      </aside>

      <section className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <div className="flex h-12 shrink-0 items-center justify-between gap-5 overflow-x-auto border-b border-white/10 bg-[#111318] px-4">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              <button onClick={navigateBack} disabled={historyIndex <= 0} className="rounded-lg p-1.5 text-white/76 transition hover:bg-white/8 disabled:opacity-28">
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button onClick={navigateForward} disabled={historyIndex >= history.length - 1} className="rounded-lg p-1.5 text-white/76 transition hover:bg-white/8 disabled:opacity-28">
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
            <div className="font-semibold text-white/70">
              Finder <span className="text-white/30">/</span> <span className="text-white">{activeLabel}</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex rounded-lg border border-white/10 bg-white/[0.06] p-0.5">
              <button onClick={() => setViewMode("grid")} className={`rounded-md p-1.5 transition ${currentViewMode === "grid" ? "bg-white/14" : "text-white/48"}`}>
                <Grid className="h-3.5 w-3.5" />
              </button>
              <button onClick={() => setViewMode("list")} className={`rounded-md p-1.5 transition ${currentViewMode === "list" ? "bg-white/14" : "text-white/48"}`}>
                <List className="h-3.5 w-3.5" />
              </button>
            </div>
            <div className="relative">
              <Search className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-white/38" />
              <input
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search"
                className="h-8 w-40 rounded-lg border border-white/10 bg-white/[0.06] pl-8 pr-3 text-[12px] font-medium text-white outline-none transition focus:w-52 focus:border-sky-300/40"
              />
            </div>
          </div>
        </div>

        <div className="relative flex min-h-0 flex-1 overflow-auto bg-[#0f1115] bg-[radial-gradient(circle_at_18%_0%,rgba(56,189,248,0.08),transparent_26%)]">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeSection}-${searchQuery ? "search" : "section"}`}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="min-w-0 flex-1 overflow-auto p-5"
            >
              {renderSection()}
            </motion.div>
          </AnimatePresence>

          <PreviewPanel item={preview} onClose={() => setPreview(null)} />
          
          {contextMenu && (
            <div
              style={{ top: contextMenu.y, left: contextMenu.x }}
              className="fixed z-[100] w-48 rounded-lg border border-white/10 bg-[#1a1a24]/95 py-1 text-xs font-semibold text-white shadow-2xl backdrop-blur-xl animate-in fade-in zoom-in-95 duration-100"
              onContextMenu={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => { setPreview(contextMenu.item); handleCloseContextMenu(); }}
                className="flex w-full cursor-pointer items-center gap-2 px-3 py-1.5 text-left transition-colors hover:bg-sky-500 hover:text-white"
              >
                <Folder className="h-3.5 w-3.5" />
                <span>Open {contextMenu.item.kicker || "Item"}</span>
              </button>
              {contextMenu.item.actions?.map((action, idx) => (
                <React.Fragment key={idx}>
                  {action.href ? (
                    <a
                      href={action.href}
                      download={action.download}
                      target={action.href.startsWith("mailto:") || action.download ? undefined : "_blank"}
                      rel="noreferrer"
                      onClick={handleCloseContextMenu}
                      className="flex w-full cursor-pointer items-center gap-2 px-3 py-1.5 text-left transition-colors hover:bg-sky-500 hover:text-white"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>{action.label}</span>
                    </a>
                  ) : (
                    <button
                      onClick={() => { action.onClick?.(); handleCloseContextMenu(); }}
                      className="flex w-full cursor-pointer items-center gap-2 px-3 py-1.5 text-left transition-colors hover:bg-sky-500 hover:text-white"
                    >
                      <LinkIcon className="h-3.5 w-3.5" />
                      <span>{action.label}</span>
                    </button>
                  )}
                </React.Fragment>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

const FinderGrid = ({
  children,
  minCardWidth = 320,
}: {
  children: React.ReactNode;
  minCardWidth?: number;
}) => (
  <div
    className="grid gap-4"
    style={{ gridTemplateColumns: `repeat(auto-fill, minmax(min(100%, ${minCardWidth}px), 1fr))` }}
  >
    {children}
  </div>
);

const SmallFinderTile = ({ item, isSkill = false }: { item: PreviewItem; isSkill?: boolean }) => (
  <div className="flex h-full flex-col items-center p-2">
    {isSkill ? (
      <motion.div
        animate={{ y: [0, -4, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        className="flex h-14 w-14 items-center justify-center"
      >
        <VisualImage src={item.image} alt={item.title} className="h-full w-full drop-shadow-md" imgClassName="object-contain" style={item.imageStyle} />
      </motion.div>
    ) : (
      <VisualImage src={item.image} alt={item.title} className="h-14 w-14 shrink-0 drop-shadow-md" imgClassName="object-contain" style={item.imageStyle} />
    )}
    <div className="mt-2 flex w-full flex-1 flex-col justify-start px-1 text-center">
      <h3 className="line-clamp-2 text-[11px] font-medium leading-snug text-white drop-shadow-sm">{item.title}</h3>
    </div>
  </div>
);

const ProjectsFinder = ({ items, onSelect, viewMode = "grid" }: { items: PreviewItem[]; onSelect: (item: PreviewItem) => void; viewMode?: "grid" | "list" }) => (
  viewMode === "grid" ? (
    <FinderGrid minCardWidth={90}>
      {items.map((item) => (
        <FinderCard key={item.id} item={item} onSelect={onSelect} onContextMenu={(e, itm) => { e.preventDefault(); e.stopPropagation(); setContextMenu({x: e.clientX, y: e.clientY, item: itm}); }} transparent={true} className="w-full">
          <SmallFinderTile item={item} />
        </FinderCard>
      ))}
    </FinderGrid>
  ) : (
    <FinderGrid>
      {items.map((item) => (
        <FinderCard key={item.id} item={item} onSelect={onSelect} onContextMenu={(e, itm) => { e.preventDefault(); e.stopPropagation(); setContextMenu({x: e.clientX, y: e.clientY, item: itm}); }} className="min-h-[310px] w-full">
          <VisualImage src={item.image} alt={item.title} className="h-40 bg-white/[0.04]" style={item.imageStyle} />
          <div className="p-4">
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-lg font-bold tracking-tight text-white">{item.title}</h3>
              <span className="rounded-full bg-emerald-400/12 px-2 py-1 text-[10px] font-bold text-emerald-200">{item.meta}</span>
            </div>
            <p className="mt-2 line-clamp-2 text-[12px] leading-relaxed text-white/62">{item.description}</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {item.subtitle.split(" • ").slice(0, 4).map((tech) => (
                <span key={tech} className="rounded-full border border-white/10 bg-white/[0.06] px-2 py-1 text-[10px] font-semibold text-white/70">
                  {tech}
                </span>
              ))}
            </div>
            {item.actions && item.actions.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {item.actions.map((action, i) => (
                  <span key={i} className={`rounded-lg px-3 py-1.5 text-[11px] font-bold ${i === 0 ? "bg-sky-400 text-sky-950" : "bg-white/10 text-white/82"}`}>
                    {action.label}
                  </span>
                ))}
              </div>
            )}
          </div>
        </FinderCard>
      ))}
    </FinderGrid>
  )
);

const AchievementsFinder = ({ items, onSelect, viewMode = "grid" }: { items: PreviewItem[]; onSelect: (item: PreviewItem) => void; viewMode?: "grid" | "list" }) => (
  viewMode === "grid" ? (
    <FinderGrid minCardWidth={90}>
      {items.map((item) => (
        <FinderCard key={item.id} item={item} onSelect={onSelect} onContextMenu={(e, itm) => { e.preventDefault(); e.stopPropagation(); setContextMenu({x: e.clientX, y: e.clientY, item: itm}); }} transparent={true} className="w-full">
          <SmallFinderTile item={item} />
        </FinderCard>
      ))}
    </FinderGrid>
  ) : (
    <div className="grid gap-4" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 320px), 1fr))" }}>
      {items.map((item) => (
        <FinderCard key={item.id} item={item} onSelect={onSelect} onContextMenu={(e, itm) => { e.preventDefault(); e.stopPropagation(); setContextMenu({x: e.clientX, y: e.clientY, item: itm}); }} transparent={true} className="w-full">
          <div className="flex min-h-[132px] gap-4 p-4">
            <VisualImage src={item.image} alt={item.title} className="h-24 w-24 shrink-0 rounded-2xl bg-white/[0.06]" imgClassName="object-contain p-4" style={item.imageStyle} />
            <div className="min-w-0 flex-1">
              <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-amber-200">{item.meta}</div>
              <h3 className="mt-1 text-base font-bold text-white">{item.title}</h3>
              <p className="mt-1 text-[12px] font-semibold text-white/52">{item.subtitle}</p>
              <p className="mt-2 line-clamp-2 text-[12px] leading-relaxed text-white/62">{item.description}</p>
              {item.actions && item.actions.length > 0 && (
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  {item.actions.map((action, i) => (
                    <span key={i} className={`rounded-lg px-3 py-1.5 text-[11px] font-bold ${i === 0 ? "bg-sky-400 text-sky-950" : "bg-white/10 text-white/78"}`}>
                      {action.label}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </FinderCard>
      ))}
    </div>
  )
);

const TimelineFinder = ({ items, onSelect, viewMode = "grid" }: { items: PreviewItem[]; onSelect: (item: PreviewItem) => void; viewMode?: "grid" | "list" }) => (
  viewMode === "grid" ? (
    <FinderGrid minCardWidth={90}>
      {items.map((item) => (
        <FinderCard key={item.id} item={item} onSelect={onSelect} onContextMenu={(e, itm) => { e.preventDefault(); e.stopPropagation(); setContextMenu({x: e.clientX, y: e.clientY, item: itm}); }} transparent={true} className="w-full">
          <SmallFinderTile item={item} />
        </FinderCard>
      ))}
    </FinderGrid>
  ) : (
    <div className="relative grid gap-4 pl-5 before:absolute before:bottom-4 before:left-2 before:top-4 before:w-px before:bg-white/12" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 320px), 1fr))" }}>
      {items.map((item) => (
        <div key={item.id} className="relative w-full before:absolute before:-left-[18px] before:top-6 before:h-3 before:w-3 before:rounded-full before:border before:border-sky-200/80 before:bg-[#0f1115]">
          <FinderCard item={item} onSelect={onSelect} onContextMenu={(e, itm) => { e.preventDefault(); e.stopPropagation(); setContextMenu({x: e.clientX, y: e.clientY, item: itm}); }}>
            <div className="flex gap-4 p-4">
              <VisualImage src={item.image} alt={item.title} className="h-24 w-28 shrink-0 rounded-2xl bg-white/[0.06]" imgClassName="object-contain p-4" style={item.imageStyle} />
              <div>
                <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.14em] text-sky-300/80">
                  <Calendar className="h-3 w-3" />
                  {item.meta}
                </div>
                <h3 className="mt-1 text-base font-bold text-white">{item.title}</h3>
                <p className="mt-1 text-[12px] font-semibold text-white/50">{item.subtitle}</p>
                <p className="mt-2 line-clamp-2 text-[12px] leading-relaxed text-white/62">{item.description}</p>
              </div>
            </div>
          </FinderCard>
        </div>
      ))}
    </div>
  )
);

const EducationFinder = ({ item, onSelect, viewMode = "grid" }: { item: PreviewItem; onSelect: (item: PreviewItem) => void; viewMode?: "grid" | "list" }) => {
  const getCertImage = (cert: string) => {
    if (cert.includes("AWS")) return "/brands/aws cloud-modified.png";
    if (cert.includes("Google") || cert.includes("Gemini")) return "/brands/google-modified.png";
    if (cert.includes("CodeAlpha")) return "/brands/code alpha-modified.png";
    return "/wallpaper.png";
  };

  if (viewMode === "grid") {
    const items = [
      item,
      {
        ...item,
        id: `cert-degree`,
        title: "B.Sc IT from Uttaranchal University",
        subtitle: "Degree",
        description: "Bachelor of Science in Information Technology, Uttaranchal University, Dehradun.",
        kicker: "Education",
        image: "/certifications/uu-logo.png"
      },
      ...PERSONAL_INFO.education.certifications.map((cert, index) => ({
        ...item, id: `cert-${index}`, title: cert, subtitle: "Professional Certification", description: cert, kicker: "Certificate", image: getCertImage(cert)
      }))
    ];
    return (
      <FinderGrid minCardWidth={90}>
        {items.map((itm) => (
          <FinderCard key={itm.id} item={itm} onSelect={onSelect} onContextMenu={(e, itm) => { e.preventDefault(); e.stopPropagation(); setContextMenu({x: e.clientX, y: e.clientY, item: itm}); }} transparent={true} className="w-full">
            <SmallFinderTile item={itm} />
          </FinderCard>
        ))}
      </FinderGrid>
    );
  }

  return (
    <div className="space-y-4">
      <FinderCard item={item} onSelect={onSelect} onContextMenu={(e, itm) => { e.preventDefault(); e.stopPropagation(); setContextMenu({x: e.clientX, y: e.clientY, item: itm}); }}>
        <div className="p-5">
          <div className="flex items-center gap-4">
            <VisualImage src={item.image} alt={item.title} className="h-20 w-20 shrink-0 rounded-2xl bg-white/[0.06]" imgClassName="object-contain p-2" style={item.imageStyle} />
            <div className="min-w-0 flex-1">
              <div className="mb-1.5 inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] font-bold text-white">
                <MapPin className="h-3 w-3" />
                Dehradun, Uttarakhand
              </div>
              <h2 className="text-xl font-bold text-white truncate">{item.title}</h2>
              <p className="mt-1 text-sm font-semibold text-sky-200/80 truncate">{item.subtitle}</p>
            </div>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-white/68">{item.description}</p>
        </div>
      </FinderCard>
      <FinderGrid>
        <FinderCard
          key="degree"
          item={{
            ...item,
            id: `cert-degree`,
            title: "B.Sc IT from Uttaranchal University",
            subtitle: "Degree",
            description: "Bachelor of Science in Information Technology, Uttaranchal University, Dehradun.",
            kicker: "Education",
            image: "/certifications/uu-logo.png"
          }}
          onSelect={onSelect}
          onContextMenu={(e, itm) => { e.preventDefault(); e.stopPropagation(); setContextMenu({x: e.clientX, y: e.clientY, item: itm}); }}
        >
          <div className="p-4">
            <VisualImage src="/certifications/uu-logo.png" alt="University Logo" className="h-12 w-12 rounded-xl bg-white/[0.06]" imgClassName="object-contain p-2" />
            <h3 className="mt-3 text-sm font-bold text-white">B.Sc IT from Uttaranchal University</h3>
            <p className="mt-2 text-[12px] text-white/54">Click for Finder preview.</p>
          </div>
        </FinderCard>
        {PERSONAL_INFO.education.certifications.map((cert, index) => (
          <FinderCard
            key={cert}
            item={{ ...item, id: `cert-${index}`, title: cert, subtitle: "Professional Certification", description: cert, kicker: "Certificate", image: getCertImage(cert) }}
            onSelect={onSelect}
            onContextMenu={(e, itm) => { e.preventDefault(); e.stopPropagation(); setContextMenu({x: e.clientX, y: e.clientY, item: itm}); }}
          >
            <div className="p-4">
              <VisualImage src={getCertImage(cert)} alt={cert} className="h-12 w-12 rounded-xl bg-white/[0.06]" imgClassName="object-contain p-2" />
              <h3 className="mt-3 text-sm font-bold text-white">{cert}</h3>
              <p className="mt-2 text-[12px] text-white/54">Click for Finder preview.</p>
            </div>
          </FinderCard>
        ))}
      </FinderGrid>
    </div>
  );
};

const AboutFinder = ({ item, onSelect, viewMode = "grid" }: { item: PreviewItem; onSelect: (item: PreviewItem) => void; viewMode?: "grid" | "list" }) => {
  const stats = [
    { title: "Experience", body: "Internships, hackathons, and campus leadership.", image: "https://img.icons8.com/color/512/briefcase.png" },
    { title: "Achievements", body: `${AMBASSADOR_ROLES.length}+ ambassador and community roles.`, image: "https://img.icons8.com/color/512/trophy.png" },
    { title: "Projects", body: `${PROJECTS.length} shipped portfolio projects.`, image: "https://img.icons8.com/color/512/code.png" },
    { title: "Location", body: PERSONAL_INFO.address, image: "https://img.icons8.com/color/512/marker.png" },
  ];

  if (viewMode === "grid") {
    const items = [
      item,
      ...stats.map((stat) => ({
        ...item,
        id: `stat-${stat.title}`,
        title: stat.title,
        subtitle: "Quick Stat",
        description: stat.body,
        kicker: "Profile",
        image: stat.image,
        bullets: [stat.body, "Click for more details in the respective section."],
      }))
    ];
    return (
      <FinderGrid minCardWidth={90}>
        {items.map((itm) => (
          <FinderCard key={itm.id} item={itm} onSelect={onSelect} onContextMenu={(e, itm) => { e.preventDefault(); e.stopPropagation(); setContextMenu({x: e.clientX, y: e.clientY, item: itm}); }} transparent={true} className="w-full">
            <SmallFinderTile item={itm} />
          </FinderCard>
        ))}
      </FinderGrid>
    );
  }

  return (
    <div className="grid gap-4" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 420px), 1fr))" }}>
      <FinderCard item={item} onSelect={onSelect} onContextMenu={(e, itm) => { e.preventDefault(); e.stopPropagation(); setContextMenu({x: e.clientX, y: e.clientY, item: itm}); }} transparent={true} className="w-full">
        <div className="p-5">
          <div className="flex items-center gap-4">
            <VisualImage src={item.image} alt={item.title} className="h-24 w-24 shrink-0 rounded-full border border-white/18 bg-white/[0.06]" style={item.imageStyle} />
            <div>
              <h2 className="text-2xl font-bold text-white">{item.title}</h2>
              <p className="mt-1 text-sm font-semibold text-sky-200/80">{item.subtitle}</p>
              <p className="mt-2 text-[12px] text-white/52">{item.meta}</p>
            </div>
          </div>
          <p className="mt-5 text-sm leading-relaxed text-white/68">{item.description}</p>
        </div>
      </FinderCard>
      <FinderGrid minCardWidth={90}>
        {stats.map(({ title, body, image }) => (
          <FinderCard key={title} item={{ ...item, id: `stat-${title}`, title, subtitle: "Quick Stat", description: body, kicker: "Profile", image, bullets: [body, "Click for more details in the respective section."] }} onSelect={onSelect} onContextMenu={(e, itm) => { e.preventDefault(); e.stopPropagation(); setContextMenu({x: e.clientX, y: e.clientY, item: itm}); }}>
            <div className="p-4">
              <img src={image} alt={title} className="h-7 w-7 object-contain drop-shadow-md" />
              <h3 className="mt-3 text-base font-bold text-white">{title}</h3>
              <p className="mt-1 text-[12px] leading-relaxed text-white/58">{body}</p>
            </div>
          </FinderCard>
        ))}
      </FinderGrid>
    </div>
  );
};

const SkillsFinder = ({ onSelect, viewMode = "grid" }: { onSelect: (item: PreviewItem) => void; viewMode?: "grid" | "list" }) => (
  <div className="space-y-5">
    {SKILLS.map((category) => (
      <div key={category.category}>
        <h3 className="mb-3 text-[11px] font-bold uppercase tracking-[0.16em] text-white/44">{category.category}</h3>
          <div className="grid gap-3" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))" }}>
          {category.items.map((skill) => {
            const skillLower = skill.skill_name.toLowerCase();
            const matchingProjects = PROJECTS.filter(p => p.techStack?.some(t => t.toLowerCase().includes(skillLower) || skillLower.includes(t.toLowerCase())));
            
            const projectBullets = matchingProjects.length > 0 
              ? matchingProjects.map(p => `Used in project: ${p.title}`)
              : ["Used in various academic and personal projects."];

            const item: PreviewItem = {
              id: `skill-${skill.skill_name}`,
              title: skill.skill_name,
              subtitle: category.category,
              image: imageForSkill(skill.skill_name),
              kicker: "Skill",
              description: `${skill.skill_name} experience level: ${skill.level ?? 85}%.`,
              meta: `${skill.level ?? 85}%`,
              bullets: projectBullets,
              actions: matchingProjects.map(p => ({
                label: `View ${p.title}`,
                href: p.github || p.link
              }))
            };
            return (
              <FinderCard key={skill.skill_name} item={item} onSelect={onSelect} onContextMenu={(e, itm) => { e.preventDefault(); e.stopPropagation(); setContextMenu({x: e.clientX, y: e.clientY, item: itm}); }} transparent={true} className="w-full">
                {viewMode === "grid" ? (
                  <SmallFinderTile item={item} isSkill />
                ) : (
                  <div className="p-4">
                    <motion.div
                      animate={{ y: [0, -4, 0] }}
                      transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                    >
                      <VisualImage src={item.image} alt={skill.skill_name} className="h-14 w-14 rounded-2xl bg-white/[0.06]" imgClassName="object-contain p-3 drop-shadow-md" />
                    </motion.div>
                    <h4 className="mt-4 text-sm font-bold text-white">{skill.skill_name}</h4>
                    <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
                      <div className="h-full rounded-full bg-sky-300" style={{ width: `${skill.level ?? 85}%` }} />
                    </div>
                    <p className="mt-2 text-[11px] font-semibold text-white/48">{skill.level ?? 85}% experience</p>
                  </div>
                )}
              </FinderCard>
            );
          })}
        </div>
      </div>
    ))}
  </div>
);

const PhotosFinder = ({ onSelect, openPhotos, viewMode = "grid" }: { onSelect: (item: PreviewItem) => void; openPhotos: () => void; viewMode?: "grid" | "list" }) => {
  const albums = ["Hackathons", "College Events", "Esports Tournaments", "Certificates", "Personal Highlights"];
  return (
    <FinderGrid minCardWidth={viewMode === "grid" ? 90 : 320}>
      {albums.map((album, index) => {
        const item: PreviewItem = {
          id: `album-${album}`,
          title: album,
          subtitle: `${6 + index * 2} items`,
          image: index % 2 === 0 ? "/wallpaper.png" : "/login-icon.jpeg",
          kicker: "Photo Album",
          description: `${album} album in the Photos library. Click to preview, double-click to open Photos.`,
          actions: [{ label: "Open Photos", onClick: openPhotos }],
        };
        return (
          <FinderCard key={album} item={item} onSelect={onSelect} onContextMenu={(e, itm) => { e.preventDefault(); e.stopPropagation(); setContextMenu({x: e.clientX, y: e.clientY, item: itm}); }} transparent={true} className="w-full">
            <div onDoubleClick={openPhotos} className="h-full">
              {viewMode === "grid" ? (
                <SmallFinderTile item={item} />
              ) : (
                <>
                  <VisualImage src={item.image} alt={album} className="h-36 bg-white/[0.04]" />
                  <div className="p-4">
                    <h3 className="text-base font-bold text-white">{album}</h3>
                    <p className="mt-1 text-[12px] text-white/52">{item.subtitle}</p>
                  </div>
                </>
              )}
            </div>
          </FinderCard>
        );
      })}
    </FinderGrid>
  );
};

const ResumeFinder = ({ item, onSelect, viewMode = "grid" }: { item: PreviewItem; onSelect: (item: PreviewItem) => void; viewMode?: "grid" | "list" }) => (
  viewMode === "grid" ? (
    <FinderGrid minCardWidth={90}>
      <FinderCard item={item} onSelect={onSelect} onContextMenu={(e, itm) => { e.preventDefault(); e.stopPropagation(); setContextMenu({x: e.clientX, y: e.clientY, item: itm}); }} transparent={true} className="w-full">
        <SmallFinderTile item={item} />
      </FinderCard>
    </FinderGrid>
  ) : (
    <FinderCard item={item} onSelect={onSelect} onContextMenu={(e, itm) => { e.preventDefault(); e.stopPropagation(); setContextMenu({x: e.clientX, y: e.clientY, item: itm}); }} className="w-full max-w-2xl">
      <div className="bg-white p-7 text-neutral-900">
        <div className="border-b border-neutral-200 pb-4 text-center">
          <h2 className="text-2xl font-bold uppercase tracking-tight">{PERSONAL_INFO.name}</h2>
          <p className="mt-1 text-[11px] font-semibold uppercase tracking-wide text-neutral-500">{PERSONAL_INFO.subtitle}</p>
        </div>
        <div className="mt-5 space-y-4 text-[12px] leading-relaxed text-neutral-600">
          <p>{item.description}</p>
          <p>{PERSONAL_INFO.about.goals}</p>
          <p className="font-semibold text-neutral-900">Click to open Finder preview, or use Download/Print from the preview panel.</p>
        </div>
      </div>
    </FinderCard>
  )
);

const ContactFinder = ({ onSelect, viewMode = "grid" }: { onSelect: (item: PreviewItem) => void; viewMode?: "grid" | "list" }) => {
  const items: PreviewItem[] = [
    { id: "contact-email", title: SOCIALS.email, subtitle: "Email", image: "/icons/mail.png", kicker: "Contact", description: "Primary email for project, internship, and collaboration inquiries.", actions: [{ label: "Send Email", href: `mailto:${SOCIALS.email}` }] },
    { id: "contact-github", title: "GitHub", subtitle: "@dr5t", image: "/icons/github.png", kicker: "Social", description: "Source code, experiments, and shipped repositories.", actions: [{ label: "Open GitHub", href: SOCIALS.github }] },
    { id: "contact-linkedin", title: "LinkedIn", subtitle: "Professional profile", image: "/icons/linkedin.png", kicker: "Social", description: "Professional updates, roles, and connection channel.", actions: [{ label: "Open LinkedIn", href: SOCIALS.linkedin }] },
  ];
  
  if (viewMode === "grid") {
    return (
      <FinderGrid minCardWidth={90}>
        {items.map((item) => (
          <FinderCard key={item.id} item={item} onSelect={onSelect} onContextMenu={(e, itm) => { e.preventDefault(); e.stopPropagation(); setContextMenu({x: e.clientX, y: e.clientY, item: itm}); }} transparent={true} className="w-full">
            <SmallFinderTile item={item} />
          </FinderCard>
        ))}
      </FinderGrid>
    );
  }

  return (
    <div className="grid gap-4" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 320px), 1fr))" }}>
      {items.map((item) => (
        <FinderCard key={item.id} item={item} onSelect={onSelect} onContextMenu={(e, itm) => { e.preventDefault(); e.stopPropagation(); setContextMenu({x: e.clientX, y: e.clientY, item: itm}); }} transparent={true} className="w-full">
          <div className="flex min-h-[132px] gap-4 p-4">
            <VisualImage src={item.image} alt={item.title} className="h-24 w-24 shrink-0 rounded-2xl bg-white/[0.06]" imgClassName="object-contain p-4" />
            <div className="min-w-0 flex-1">
              <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-amber-200">{item.kicker}</div>
              <h3 className="mt-1 text-base font-bold text-white">{item.title}</h3>
              <p className="mt-1 text-[12px] font-semibold text-white/52">{item.subtitle}</p>
              <p className="mt-2 line-clamp-2 text-[12px] leading-relaxed text-white/62">{item.description}</p>
            </div>
          </div>
        </FinderCard>
      ))}
    </div>
  );
};

const PreviewPanel = ({ item, onClose }: { item: PreviewItem | null; onClose: () => void }) => (
  <AnimatePresence>
    {item && (
      <motion.aside
        initial={{ x: 340, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        exit={{ x: 340, opacity: 0 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="w-[30%] min-w-[280px] max-w-[400px] shrink-0 overflow-auto border-l border-white/10 bg-[#151821] p-4 shadow-[-18px_0_44px_rgba(0,0,0,0.2)]"
      >
        <div className="mb-4 flex items-center justify-between">
          <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/38">Preview</div>
          <button onClick={onClose} className="rounded-lg p-1.5 text-white/52 transition hover:bg-white/10 hover:text-white">
            <X className="h-4 w-4" />
          </button>
        </div>
        <VisualImage src={item.image} alt={item.title} className="aspect-video w-full shrink-0 rounded-2xl bg-white/[0.04]" imgClassName="object-contain p-2" />
        <div className="mt-5">
          <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-sky-300/80">{item.kicker}</div>
          <h2 className="mt-1.5 text-2xl font-bold leading-tight text-white">{item.title}</h2>
          <p className="mt-1.5 text-[13px] font-semibold text-white/60">{item.subtitle}</p>

          <div className="mt-6 flex flex-col gap-4">
            {item.meta && (
              <div className="inline-flex w-fit items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs font-bold text-white/80">
                <Info className="h-4 w-4 text-sky-400" />
                {item.meta}
              </div>
            )}
            <p className="text-[13px] leading-relaxed text-white/70">{item.description}</p>
          </div>

          {item.bullets && (
            <div className="mt-6 space-y-2.5">
              <div className="mb-3 text-[10px] font-bold uppercase tracking-wider text-white/40">Details</div>
              {item.bullets.map((bullet) => (
                <div key={bullet} className="flex items-start gap-3 rounded-xl border border-white/5 bg-white/[0.02] p-3 text-[12px] leading-relaxed text-white/70">
                  <div className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400/80" />
                  <span>{bullet}</span>
                </div>
              ))}
            </div>
          )}
          {item.actions && (
            <div className="mt-6 flex flex-wrap gap-2">
              {item.actions.map((action) =>
                action.href ? (
                  <a key={action.label} href={action.href} download={action.download} target={action.href.startsWith("mailto:") || action.download ? undefined : "_blank"} rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-lg bg-sky-400 px-3 py-2 text-[11px] font-bold text-sky-950">
                    {action.label}
                    <ExternalLink className="h-3 w-3" />
                  </a>
                ) : (
                  <button key={action.label} onClick={action.onClick} className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-2 text-[11px] font-bold text-white/78 transition hover:bg-white/14">
                    {action.label}
                    <LinkIcon className="h-3 w-3" />
                  </button>
                )
              )}
            </div>
          )}
        </div>
      </motion.aside>
    )}
  </AnimatePresence>
);

export default FinderApp;
