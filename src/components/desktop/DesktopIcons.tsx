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
  { key: "developer-workspace", label: "Developer Workspace", appId: "developer-workspace", iconName: "developer-workspace" },
  { key: "journey", label: "Journey.timeline", appId: "journey", iconName: "safari" },
  { key: "resume", label: "Resume.pdf", appId: "resume", iconName: "notes" },
  { key: "contact", label: "Contact.vcf", appId: "contacts", iconName: "contacts" },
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
  const { showDesktopIcons, autoArrangeIcons } = useWorkspaceStore();
  const setActiveSection = useFinderStore((state) => state.setActiveSection);
  const boundsRef = React.useRef<HTMLDivElement>(null);
  const [selectedIconIds, setSelectedIconIds] = React.useState<string[]>([]);
  const [positions, setPositions] = React.useState<IconPositions>(defaultPositions);
  const [selectionRect, setSelectionRect] = React.useState<{
    startX: number;
    startY: number;
    x: number;
    y: number;
    width: number;
    height: number;
  } | null>(null);
  const selectionStartRef = React.useRef<{ x: number; y: number } | null>(null);

  React.useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const saved = safeParsePositions(window.localStorage.getItem(STORAGE_KEY));
      if (saved) {
        setPositions({ ...defaultPositions(), ...saved });
      }
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  React.useEffect(() => {
    if (autoArrangeIcons) {
      const frame = requestAnimationFrame(() => {
        setPositions(defaultPositions());
      });
      return () => cancelAnimationFrame(frame);
    }
  }, [autoArrangeIcons]);

  const savePosition = (key: string, position: { x: number; y: number }) => {
    setPositions((prev) => {
      const next = { ...prev, [key]: position };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  };

  const openIcon = (icon: DesktopIconInfo) => {
    if (icon.section) setActiveSection(icon.section);
    openApp(icon.appId);
  };

  const handleDesktopPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0 || event.target !== event.currentTarget) return;
    const bounds = boundsRef.current?.getBoundingClientRect();
    if (!bounds) return;

    if (!event.metaKey && !event.ctrlKey) {
      setSelectedIconIds([]);
    }
    const start = {
      x: event.clientX - bounds.left,
      y: event.clientY - bounds.top,
    };
    selectionStartRef.current = start;
    setSelectionRect({ startX: start.x, startY: start.y, x: start.x, y: start.y, width: 0, height: 0 });
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handleDesktopPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const start = selectionStartRef.current;
    if (!start) return;
    const bounds = boundsRef.current?.getBoundingClientRect();
    if (!bounds) return;

    const current = {
      x: Math.max(0, Math.min(event.clientX - bounds.left, bounds.width)),
      y: Math.max(0, Math.min(event.clientY - bounds.top, bounds.height)),
    };

    const newRect = {
      startX: start.x,
      startY: start.y,
      x: Math.min(start.x, current.x),
      y: Math.min(start.y, current.y),
      width: Math.abs(current.x - start.x),
      height: Math.abs(current.y - start.y),
    };
    
    setSelectionRect(newRect);

    // Multi-select intersection
    const newSelected: string[] = [];
    icons.forEach(icon => {
      const pos = positions[icon.key] || defaultPositions()[icon.key];
      // Icon dimension approximations
      const iconRect = { x: pos.x, y: pos.y, width: 84, height: 80 };
      
      const intersectX = Math.max(0, Math.min(newRect.x + newRect.width, iconRect.x + iconRect.width) - Math.max(newRect.x, iconRect.x));
      const intersectY = Math.max(0, Math.min(newRect.y + newRect.height, iconRect.y + iconRect.height) - Math.max(newRect.y, iconRect.y));
      
      if (intersectX > 0 && intersectY > 0) {
        newSelected.push(icon.key);
      }
    });
    setSelectedIconIds(newSelected);
  };

  const handleDesktopPointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    selectionStartRef.current = null;
    setSelectionRect(null);
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  if (!showDesktopIcons) return null;

  return (
    <div
      ref={boundsRef}
      className="absolute left-0 right-0 top-0 bottom-[88px] z-0 pointer-events-auto select-none"
      onPointerDown={handleDesktopPointerDown}
      onPointerMove={handleDesktopPointerMove}
      onPointerUp={handleDesktopPointerUp}
      onPointerCancel={handleDesktopPointerUp}
    >
      {selectionRect && selectionRect.width + selectionRect.height > 6 && (
        <div
          className="absolute pointer-events-none rounded-sm border border-sky-300/70 bg-sky-400/18"
          style={{
            transform: `translate3d(${selectionRect.x}px, ${selectionRect.y}px, 0)`,
            width: selectionRect.width,
            height: selectionRect.height,
          }}
        />
      )}
      {icons.map((icon) => {
        const pos = positions[icon.key];
        if (!pos) return null;

        return (
          <DesktopIcon
            key={icon.key}
            icon={icon}
            position={pos}
            selected={selectedIconIds.includes(icon.key)}
            onSelect={(e) => {
              if (e?.metaKey || e?.ctrlKey) {
                setSelectedIconIds(prev => prev.includes(icon.key) ? prev.filter(id => id !== icon.key) : [...prev, icon.key]);
              } else {
                setSelectedIconIds([icon.key]);
              }
            }}
            onOpen={() => openIcon(icon)}
            onDrag={(x, y) => setPositions((prev) => ({ ...prev, [icon.key]: { x, y } }))}
            onStop={(x, y) => savePosition(icon.key, { 
              x: Math.round((x - 24) / 84) * 84 + 24, 
              y: Math.round((y - 48) / 92) * 92 + 48 
            })}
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
  onSelect: (e?: React.MouseEvent) => void;
  onOpen: () => void;
  onDrag: (x: number, y: number) => void;
  onStop: (x: number, y: number) => void;
  boundsRef: React.RefObject<HTMLDivElement | null>;
}) => {
  const draggedRef = React.useRef(false);
  const { ref, style, isDragging, dragHandlers } = useDraggable({
    position,
    boundsRef,
    grid: 10,
    onDragStart: onSelect,
    onDrag: ({ x, y }) => {
      draggedRef.current = true;
      onDrag(x, y);
    },
    onDragEnd: ({ x, y }) => onStop(x, y),
  });

  return (
    <div
      ref={ref}
      style={style}
      {...dragHandlers}
      onClick={(e) => {
        e.stopPropagation();
        if (draggedRef.current) {
          draggedRef.current = false;
        }
        onSelect(e);
      }}
      onDoubleClick={(e) => {
        e.stopPropagation();
        if (draggedRef.current) {
          draggedRef.current = false;
          return;
        }
        onOpen();
      }}
      className={`absolute left-0 top-0 pointer-events-auto w-[84px] touch-none flex flex-col items-center gap-0 p-1 rounded-lg cursor-default text-center z-10 ${
        isDragging ? "z-20 opacity-80" : ""
      }`}
    >
      <div className={`relative h-[52px] w-[52px] transition-all duration-100 ${selected ? "brightness-[0.7]" : ""}`}>
        <Image 
          src={icon.appId === "journey" ? "/login-icon.jpeg" : `/icons/${icon.iconName}.png`} 
          alt={icon.label} 
          fill 
          sizes="52px" 
          className={`object-contain drop-shadow-md pointer-events-none ${icon.appId === "journey" ? "rounded-full" : ""}`} 
          unoptimized 
        />
      </div>
      <span 
        className={`px-1.5 py-[1px] mt-0.5 text-[11px] font-medium leading-[1.1] rounded-[4px] border border-transparent transition-colors line-clamp-2 ${
          selected 
            ? "bg-[#0058d0] text-white" 
            : "text-white text-shadow-desktop drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]"
        }`}
        style={{
          textShadow: selected ? "none" : "0px 1px 2px rgba(0,0,0,0.8), 0px 1px 4px rgba(0,0,0,0.5)"
        }}
      >
        {icon.label}
      </span>
    </div>
  );
};
