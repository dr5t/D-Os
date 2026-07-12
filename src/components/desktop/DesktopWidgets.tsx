"use client";

import React, { useState, useEffect } from "react";
import { 
  CalendarDays, Laptop, User
} from "lucide-react";
import { PERSONAL_INFO, PROJECTS } from "@/data/portfolio-data";
import { useDraggable } from "@/hooks/useDraggable";

const widgetClass = "rounded-[22px] border border-white/24 bg-black/30 text-white shadow-[0_18px_45px_rgba(0,0,0,0.32)] backdrop-blur-2xl backdrop-saturate-200 ring-1 ring-white/10 transition duration-300 hover:bg-black/36 hover:shadow-[0_22px_60px_rgba(0,0,0,0.38)]";
const STORAGE_KEY = "portfolio-widget-positions";
type WidgetPositions = Record<string, { x: number; y: number }>;

const safeParsePositions = (value: string | null) => {
  if (!value) return null;
  try {
    return JSON.parse(value) as WidgetPositions;
  } catch {
    return null;
  }
};

const getDefaultPositions = () => {
  const right = Math.max(24, window.innerWidth - 340);
  return {
    clock: { x: right, y: 32 },
    calendar: { x: Math.min(window.innerWidth - 164, right + 160), y: 32 },
    profile: { x: right, y: 208 },
    project: { x: right, y: 404 },
  };
};

// ==========================================
// 2. Analog Clock Widget
// ==========================================
const AnalogClockWidget: React.FC = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const secs = time.getSeconds();
  const mins = time.getMinutes();
  const hrs = time.getHours();

  const secDeg = (secs / 60) * 360;
  const minDeg = ((mins + secs / 60) / 60) * 360;
  const hrDeg = (((hrs % 12) + mins / 60) / 12) * 360;

  return (
    <div className={`w-[140px] h-[140px] p-3 flex items-center justify-center relative ${widgetClass}`}>
      <div className="w-24 h-24 rounded-full border border-white/25 relative bg-black/18 shadow-inner">
        {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
          <div 
            key={deg} 
            className="absolute left-[calc(50%-0.75px)] top-0.5 w-[1.5px] h-[6px] bg-white/75" 
            style={{ 
              transform: `rotate(${deg}deg)`,
              transformOrigin: "50% 46px"
            }}
          />
        ))}

        {/* Working hands */}
        <div 
          className="absolute left-[calc(50%-2px)] bottom-1/2 w-1 h-7 bg-white rounded-full origin-bottom"
          style={{ transform: `rotate(${hrDeg}deg)` }}
        />
        <div 
          className="absolute left-[calc(50%-1.5px)] bottom-1/2 w-[3px] h-9 bg-white/75 rounded-full origin-bottom"
          style={{ transform: `rotate(${minDeg}deg)` }}
        />
        <div 
          className="absolute left-[calc(50%-0.75px)] bottom-1/2 w-[1.5px] h-11 bg-orange-500 rounded-full origin-bottom"
          style={{ transform: `rotate(${secDeg}deg)` }}
        />
        <div className="absolute left-[calc(50%-3px)] top-[calc(50%-3px)] w-1.5 h-1.5 bg-orange-500 rounded-full z-10" />
      </div>
    </div>
  );
};

// ==========================================
// 3. Profile Widget
// ==========================================
const ProfileWidget: React.FC = () => {
  return (
    <div className={`w-[292px] min-h-[150px] p-4 flex flex-col justify-between select-none ${widgetClass}`}>
      <div className="flex items-start gap-3">
        <div className="mt-0.5 flex h-10 w-10 items-center justify-center rounded-full bg-white/14 text-white">
          <User className="h-5 w-5" />
        </div>
        <div>
          <div className="text-[17px] font-bold leading-tight">{PERSONAL_INFO.name}</div>
          <div className="mt-1 text-[13px] font-semibold text-white/78">Developer • Technical Lead</div>
          <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-white/70">
            {PERSONAL_INFO.about.goals}
          </p>
        </div>
      </div>
      <div className="mt-4 border-t border-white/14 pt-3 text-[12px] font-semibold text-white/64">
        {PERSONAL_INFO.address}
      </div>
    </div>
  );
};

// ==========================================
// 4. Calendar Month Grid Widget
// ==========================================
const CalendarGridWidget: React.FC = () => {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1).getDay();
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const offset = Array.from({ length: firstDay }, () => null);
  const gridItems = [...offset, ...days];
  const monthName = now.toLocaleDateString("en-US", { month: "long" });

  return (
    <div className={`w-[140px] h-[140px] p-2.5 flex flex-col justify-between ${widgetClass}`}>
      <div className="text-[12px] font-bold text-rose-200 px-1 flex items-center gap-1">
        <CalendarDays className="w-3 h-3" />
        {monthName}
      </div>
      <div className="grid grid-cols-7 text-[8px] text-center font-bold text-white/45">
        <span>S</span><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span>
      </div>
      <div className="grid grid-cols-7 text-[8px] gap-y-0.5 text-center font-medium">
        {gridItems.map((day, idx) => {
          if (day === null) return <span key={`empty-${idx}`} />;
          const isToday = day === now.getDate();
          return (
            <span 
              key={day} 
              className={`w-4 h-4 flex items-center justify-center rounded-full self-center mx-auto ${
                isToday 
                  ? "bg-rose-500 text-white font-bold" 
                  : "text-white/78"
              }`}
            >
              {day}
            </span>
          );
        })}
      </div>
    </div>
  );
};

const NowBuildingWidget: React.FC = () => {
  const featuredProject = PROJECTS[0];

  return (
    <div className={`w-[292px] min-h-[150px] p-4 flex flex-col justify-between select-none ${widgetClass}`}>
      <div>
        <div className="font-bold text-[12px] uppercase tracking-wider text-emerald-300 flex items-center gap-1">
          <Laptop className="w-3 h-3" />
          <span>Featured Project</span>
        </div>
        <div className="text-[18px] font-bold mt-1 leading-tight truncate">{featuredProject.title}</div>
        <div className="text-[13px] font-medium text-white/72 mt-1">{featuredProject.techStack?.join(" • ")}</div>
        <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-white/66">{featuredProject.description}</p>
      </div>
    </div>
  );
};

export const DesktopWidgets: React.FC = () => {
  const boundsRef = React.useRef<HTMLDivElement>(null);
  const [positions, setPositions] = useState<WidgetPositions>({});

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const saved = safeParsePositions(window.localStorage.getItem(STORAGE_KEY));
      setPositions({ ...getDefaultPositions(), ...saved });
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  const save = (id: string, pos: { x: number; y: number }) => {
    const next = { ...positions, [id]: pos };
    setPositions(next);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  };

  return (
    <div ref={boundsRef} className="absolute inset-0 z-0 pointer-events-none select-none">
      <WidgetShell id="clock" positions={positions} boundsRef={boundsRef} onDrag={setPositions} onStop={save}><AnalogClockWidget /></WidgetShell>
      <WidgetShell id="calendar" positions={positions} boundsRef={boundsRef} onDrag={setPositions} onStop={save}><CalendarGridWidget /></WidgetShell>
      <WidgetShell id="profile" positions={positions} boundsRef={boundsRef} onDrag={setPositions} onStop={save}><ProfileWidget /></WidgetShell>
      <WidgetShell id="project" positions={positions} boundsRef={boundsRef} onDrag={setPositions} onStop={save}><NowBuildingWidget /></WidgetShell>
    </div>
  );
};

const WidgetShell = ({
  id,
  positions,
  boundsRef,
  onDrag,
  onStop,
  children,
}: {
  id: string;
  positions: WidgetPositions;
  boundsRef: React.RefObject<HTMLDivElement | null>;
  onDrag: React.Dispatch<React.SetStateAction<WidgetPositions>>;
  onStop: (id: string, pos: { x: number; y: number }) => void;
  children: React.ReactNode;
}) => {
  const position = positions[id];
  const { ref, style, isDragging, dragHandlers } = useDraggable({
    position: position ?? { x: 0, y: 0 },
    boundsRef,
    grid: 10,
    onDrag: (pos) => onDrag((prev) => ({ ...prev, [id]: pos })),
    onDragEnd: (pos) => onStop(id, pos),
  });

  if (!position) return null;

  return (
    <div
      ref={ref}
      style={style}
      {...dragHandlers}
      className={`absolute left-0 top-0 pointer-events-auto touch-none cursor-default transition-transform ${
        isDragging ? "z-20" : ""
      }`}
    >
      {children}
    </div>
  );
};
