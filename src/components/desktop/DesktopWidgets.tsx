"use client";

import React, { useState, useEffect } from "react";
import { 
  Sun, Cloud, CloudRain, Laptop, Calendar as CalendarIcon, 
  ChevronRight 
} from "lucide-react";
import Image from "next/image";

// ==========================================
// 1. Photos Widget
// ==========================================
const PhotosWidget: React.FC = () => {
  const photos = [
    { url: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=300&auto=format&fit=crop&q=80", caption: "Google Lakecity Udaipur" },
    { url: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=300&auto=format&fit=crop&q=80", caption: "NIT Jamshedpur Hackathon" },
    { url: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=300&auto=format&fit=crop&q=80", caption: "IT-UTSAV 4.0 Launch" }
  ];
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIdx((prev) => (prev + 1) % photos.length);
    }, 8000);
    return () => clearInterval(interval);
  }, [photos.length]);

  return (
    <div className="w-[140px] h-[140px] rounded-2xl overflow-hidden relative group shadow-md border border-white/5 bg-black/20 backdrop-blur-md">
      <Image
        src={photos[idx].url}
        alt="Widget Photo"
        fill
        className="object-cover transition-all duration-1000 group-hover:scale-105"
        unoptimized
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-2.5 text-white">
        <span className="text-[10px] font-bold tracking-wide uppercase opacity-75">29 March</span>
        <span className="text-[9px] truncate font-medium opacity-90">{photos[idx].caption}</span>
      </div>
    </div>
  );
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
    <div className="w-[140px] h-[140px] rounded-2xl p-3 flex items-center justify-center relative shadow-md border border-white/10 bg-white/20 dark:bg-[#1a1a24]/40 backdrop-blur-md">
      <div className="w-24 h-24 rounded-full border border-neutral-300/30 dark:border-neutral-700/30 relative bg-black/5 dark:bg-white/5 shadow-inner">
        {/* Hour indicator marks */}
        {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
          <div 
            key={deg} 
            className="absolute left-[calc(50%-0.75px)] top-0.5 w-[1.5px] h-[6px] bg-neutral-700 dark:bg-neutral-300" 
            style={{ 
              transform: `rotate(${deg}deg)`,
              transformOrigin: "50% 46px"
            }}
          />
        ))}

        {/* Working hands */}
        <div 
          className="absolute left-[calc(50%-2px)] bottom-1/2 w-1 h-7 bg-neutral-800 dark:bg-neutral-100 rounded-full origin-bottom"
          style={{ transform: `rotate(${hrDeg}deg)` }}
        />
        <div 
          className="absolute left-[calc(50%-1.5px)] bottom-1/2 w-[3px] h-9 bg-neutral-600 dark:bg-neutral-300 rounded-full origin-bottom"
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
// 3. Weather Widget
// ==========================================
const WeatherWidget: React.FC = () => {
  return (
    <div className="w-[292px] h-[140px] rounded-2xl p-4 flex flex-col justify-between shadow-md border border-white/10 bg-white/20 dark:bg-[#1a1a24]/40 backdrop-blur-md text-neutral-800 dark:text-neutral-100 select-none">
      <div className="flex justify-between items-start">
        <div>
          <div className="font-bold text-xs">Prayagraj</div>
          <div className="text-[28px] font-light leading-none mt-1">34°</div>
          <div className="text-[10px] font-semibold text-neutral-500 dark:text-neutral-400 mt-1 flex items-center gap-1">
            <Cloud className="w-3.5 h-3.5 text-sky-400" />
            <span>Cloudy • H:34° L:28°</span>
          </div>
        </div>
        <div className="text-right">
          <Sun className="w-8 h-8 text-amber-500 animate-spin-slow" />
        </div>
      </div>

      <div className="flex justify-between border-t border-neutral-500/10 dark:border-white/5 pt-2 text-[10px] text-neutral-600 dark:text-neutral-400 font-medium">
        <div className="flex flex-col items-center">
          <span>3 PM</span>
          <Sun className="w-3.5 h-3.5 text-amber-500 my-0.5" />
          <span className="font-bold text-neutral-800 dark:text-neutral-200">34°</span>
        </div>
        <div className="flex flex-col items-center">
          <span>4 PM</span>
          <Sun className="w-3.5 h-3.5 text-amber-500 my-0.5" />
          <span className="font-bold text-neutral-800 dark:text-neutral-200">33°</span>
        </div>
        <div className="flex flex-col items-center">
          <span>5 PM</span>
          <Cloud className="w-3.5 h-3.5 text-sky-400 my-0.5" />
          <span className="font-bold text-neutral-800 dark:text-neutral-200">33°</span>
        </div>
        <div className="flex flex-col items-center">
          <span>6 PM</span>
          <Cloud className="w-3.5 h-3.5 text-sky-400 my-0.5" />
          <span className="font-bold text-neutral-800 dark:text-neutral-200">32°</span>
        </div>
        <div className="flex flex-col items-center">
          <span>7 PM</span>
          <CloudRain className="w-3.5 h-3.5 text-indigo-400 my-0.5" />
          <span className="font-bold text-neutral-800 dark:text-neutral-200">31°</span>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// 4. Calendar Month Grid Widget
// ==========================================
const CalendarGridWidget: React.FC = () => {
  const days = Array.from({ length: 31 }, (_, i) => i + 1);
  // July starts on Wednesday (offset 3 days for mock grid)
  const offset = [null, null, null];
  const gridItems = [...offset, ...days];

  return (
    <div className="w-[140px] h-[140px] rounded-2xl p-2.5 flex flex-col justify-between shadow-md border border-white/10 bg-white/20 dark:bg-[#1a1a24]/40 backdrop-blur-md text-neutral-800 dark:text-neutral-100">
      <div className="text-[10px] font-bold text-rose-500 dark:text-rose-400 uppercase tracking-wider px-1">
        July
      </div>
      <div className="grid grid-cols-7 text-[8px] text-center font-bold text-neutral-400">
        <span>S</span><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span>
      </div>
      <div className="grid grid-cols-7 text-[8px] gap-y-0.5 text-center font-medium">
        {gridItems.map((day, idx) => {
          if (day === null) return <span key={`empty-${idx}`} />;
          const isToday = day === 12;
          return (
            <span 
              key={day} 
              className={`w-4 h-4 flex items-center justify-center rounded-full self-center mx-auto ${
                isToday 
                  ? "bg-rose-500 text-white font-bold" 
                  : "text-neutral-700 dark:text-neutral-300"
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

// ==========================================
// 5. Current Focus Widget
// ==========================================
const CurrentFocusWidget: React.FC = () => {
  return (
    <div className="w-[140px] h-[140px] rounded-2xl p-4 flex flex-col justify-center items-center shadow-md border border-white/10 bg-white/20 dark:bg-[#1a1a24]/40 backdrop-blur-md text-neutral-800 dark:text-neutral-100 select-none">
      <div className="w-12 h-12 rounded-full bg-indigo-500/20 flex items-center justify-center mb-2 text-indigo-500">
        <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24"><path d="M12 3a9 9 0 0 0 9 9 9.75 9.75 0 0 1-9-9Z"/></svg>
      </div>
      <span className="font-bold text-xs">Do Not Disturb</span>
      <span className="text-[9px] text-neutral-500 mt-0.5">Coding Session</span>
    </div>
  );
};

// ==========================================
// 6. Now Building Widget
// ==========================================
const NowBuildingWidget: React.FC = () => {
  return (
    <div className="w-[292px] h-[140px] rounded-2xl p-4 flex flex-col justify-between shadow-md border border-white/10 bg-white/20 dark:bg-[#1a1a24]/40 backdrop-blur-md text-neutral-800 dark:text-neutral-100 select-none">
      <div>
        <div className="font-bold text-[10px] uppercase tracking-wider text-emerald-500 flex items-center gap-1">
          <Laptop className="w-3 h-3" />
          <span>Now Building</span>
        </div>
        <div className="text-xl font-bold mt-1 leading-tight truncate">macOS Sonoma Web</div>
        <div className="text-xs font-medium text-neutral-500 mt-0.5">Next.js • Tailwind • Framer</div>
      </div>
      <div className="w-full h-1.5 bg-black/10 dark:bg-white/10 rounded-full overflow-hidden">
        <div className="h-full bg-emerald-500 w-[75%]" />
      </div>
      <div className="text-[9px] font-bold text-right text-neutral-400 mt-1">75% Complete</div>
    </div>
  );
};

// ==========================================
// Main DesktopWidgets Container
// ==========================================
export const DesktopWidgets: React.FC = () => {
  return (
    <div className="absolute left-6 top-6 bottom-24 w-[304px] overflow-y-auto pr-2 pb-12 select-none pointer-events-auto flex flex-col gap-4 widgets-scrollbar z-0">
      <div className="flex gap-3">
        <AnalogClockWidget />
        <CurrentFocusWidget />
      </div>
      <WeatherWidget />
      <div className="flex gap-3">
        <CalendarGridWidget />
        <DateWidget />
      </div>
      <NowBuildingWidget />
    </div>
  );
};
