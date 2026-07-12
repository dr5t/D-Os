"use client";

import React from "react";
import { useWorkspaceStore } from "@/stores/workspace-store";
import { useFinderStore } from "@/stores/finder-store";
import { AppID, FinderSection } from "@/types";
import Image from "next/image";
import { useDraggable } from "@/hooks/useDraggable";

interface DesktopIconInfo {
  key: string;
  label: string;
  appId: AppID;
  section?: FinderSection;
  iconName: string;
}

const STORAGE_KEY = "portfolio-desktop-icon-positions";
const icons: DesktopIconInfo[] = [
  { key: "finder", label: "Finder", appId: "finder", section: "recents", iconName: "finder" },
  { key: "projects", label: "Projects", appId: "projects", iconName: "vscode" },
  { key: "terminal", label: "Terminal", appId: "terminal", iconName: "terminal" },
  { key: "resume", label: "My Resume", appId: "finder", section: "resume", iconName: "notes" },
  { key: "contact", label: "Contact", appId: "mail", iconName: "mail" },
];

type IconPositions = Record<string, { x: number; y: number }>;

const defaultPositions = () => {
  const x = 24;
  return Object.fromEntries(icons.map((icon, i) => [icon.key, { x, y: 48 + i * 92 }]));
};

const safeParsePositions = (value: string | null) => {
  if (!value) return null;
  try {
    return JSON.parse(value) as IconPositions;
  } catch {
    return null;
  }
};

export const DesktopIcons: React.FC = () => {
  const openApp = useWorkspaceStore((state) => state.openApp);
  const setActiveSection = useFinderStore((state) => state.setActiveSection);
  const boundsRef = React.useRef<HTMLDivElement>(null);
  const [selectedIcon, setSelectedIcon] = React.useState<string | null>(null);
  const [positions, setPositions] = React.useState<IconPositions>(defaultPositions);

  React.useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const saved = safeParsePositions(window.localStorage.getItem(STORAGE_KEY));
      if (saved) {
        setPositions({ ...defaultPositions(), ...saved });
      }
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  const savePositions = (next: IconPositions) => {
    setPositions(next);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  };

  const openIcon = (icon: DesktopIconInfo) => {
    if (icon.section) setActiveSection(icon.section);
    openApp(icon.appId);
  };

  return (
    <div ref={boundsRef} className="absolute inset-0 z-0 pointer-events-none select-none" onClick={() => setSelectedIcon(null)}>
      {icons.map((icon) => {
        const pos = positions[icon.key];
        if (!pos) return null;

        return (
          <DesktopIcon
            key={icon.key}
            icon={icon}
            position={pos}
            selected={selectedIcon === icon.key}
            onSelect={() => setSelectedIcon(icon.key)}
            onOpen={() => openIcon(icon)}
            onDrag={(x, y) => setPositions((prev) => ({ ...prev, [icon.key]: { x, y } }))}
            onStop={(x, y) => savePositions({ ...positions, [icon.key]: { x, y } })}
            boundsRef={boundsRef}
          />
        );
      })}
    </div>
  );
};

const DesktopIcon = ({
  icon,
  position,
  selected,
  onSelect,
  onOpen,
  onDrag,
  onStop,
  boundsRef,
}: {
  icon: DesktopIconInfo;
  position: { x: number; y: number };
  selected: boolean;
  onSelect: () => void;
  onOpen: () => void;
  onDrag: (x: number, y: number) => void;
  onStop: (x: number, y: number) => void;
  boundsRef: React.RefObject<HTMLDivElement | null>;
}) => {
  const { ref, style, isDragging, dragHandlers } = useDraggable({
    position,
    boundsRef,
    grid: 10,
    onDragStart: onSelect,
    onDrag: ({ x, y }) => onDrag(x, y),
    onDragEnd: ({ x, y }) => onStop(x, y),
  });

  return (
    <div
      ref={ref}
      style={style}
      {...dragHandlers}
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
      }}
      onDoubleClick={onOpen}
      className={`absolute left-0 top-0 pointer-events-auto w-20 touch-none flex flex-col items-center gap-1.5 p-1 rounded-lg cursor-default text-center transition-[background-color,box-shadow] ${
        selected ? "bg-sky-500/30 ring-1 ring-white/30" : "hover:bg-white/10"
      } ${isDragging ? "z-20 bg-sky-500/24 shadow-[0_14px_28px_rgba(0,0,0,0.22)]" : ""}`}
    >
      <div className="relative h-10 w-10">
        <Image src={`/icons/${icon.iconName}.png`} alt={icon.label} fill sizes="40px" className="object-contain drop-shadow-md pointer-events-none" unoptimized />
      </div>
      <span className="text-[11px] font-semibold leading-tight text-white drop-shadow-[0_1.5px_1.5px_rgba(0,0,0,0.8)]">{icon.label}</span>
    </div>
  );
};
