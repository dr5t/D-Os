"use client";

import React, { useState, useEffect } from "react";
import { 
  Sun, Cloud, CloudRain, Laptop, CalendarDays, Target, Activity
} from "lucide-react";

const widgetClass = "rounded-[22px] border border-white/18 bg-white/18 text-white shadow-[0_18px_45px_rgba(0,0,0,0.24)] backdrop-blur-2xl backdrop-saturate-200 ring-1 ring-black/5 transition duration-300 hover:bg-white/24 hover:shadow-[0_22px_60px_rgba(0,0,0,0.32)]";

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
// 3. Weather Widget
// ==========================================
const WeatherWidget: React.FC = () => {
  return (
    <div className={`w-[292px] h-[140px] p-4 flex flex-col justify-between select-none ${widgetClass}`}>
      <div className="flex justify-between items-start">
        <div>
          <div className="font-bold text-xs text-white/90">Prayagraj</div>
          <div className="text-[28px] font-light leading-none mt-1">34°</div>
          <div className="text-[10px] font-semibold text-white/65 mt-1 flex items-center gap-1">
            <Cloud className="w-3.5 h-3.5 text-sky-400" />
            <span>Cloudy • H:34° L:28°</span>
          </div>
        </div>
        <div className="text-right">
          <Sun className="w-8 h-8 text-amber-500 animate-spin-slow" />
        </div>
      </div>

      <div className="flex justify-between border-t border-white/12 pt-2 text-[10px] text-white/64 font-medium">
        <div className="flex flex-col items-center">
          <span>3 PM</span>
          <Sun className="w-3.5 h-3.5 text-amber-500 my-0.5" />
          <span className="font-bold text-white">34°</span>
        </div>
        <div className="flex flex-col items-center">
          <span>4 PM</span>
          <Sun className="w-3.5 h-3.5 text-amber-500 my-0.5" />
          <span className="font-bold text-white">33°</span>
        </div>
        <div className="flex flex-col items-center">
          <span>5 PM</span>
          <Cloud className="w-3.5 h-3.5 text-sky-400 my-0.5" />
          <span className="font-bold text-white">33°</span>
        </div>
        <div className="flex flex-col items-center">
          <span>6 PM</span>
          <Cloud className="w-3.5 h-3.5 text-sky-400 my-0.5" />
          <span className="font-bold text-white">32°</span>
        </div>
        <div className="flex flex-col items-center">
          <span>7 PM</span>
          <CloudRain className="w-3.5 h-3.5 text-indigo-400 my-0.5" />
          <span className="font-bold text-white">31°</span>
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
    <div className={`w-[140px] h-[140px] p-2.5 flex flex-col justify-between ${widgetClass}`}>
      <div className="text-[10px] font-bold text-rose-300 uppercase tracking-wider px-1 flex items-center gap-1">
        <CalendarDays className="w-3 h-3" />
        July
      </div>
      <div className="grid grid-cols-7 text-[8px] text-center font-bold text-white/45">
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

// ==========================================
// 5. Current Focus Widget
// ==========================================
const CurrentFocusWidget: React.FC = () => {
  return (
    <div className={`w-[140px] h-[140px] p-4 flex flex-col justify-center items-center select-none ${widgetClass}`}>
      <div className="w-12 h-12 rounded-full bg-indigo-400/22 flex items-center justify-center mb-2 text-indigo-100 shadow-[0_0_22px_rgba(129,140,248,0.32)]">
        <Target className="w-6 h-6" />
      </div>
      <span className="font-bold text-xs">Current Focus</span>
      <span className="text-[9px] text-white/58 mt-0.5">Portfolio OS polish</span>
    </div>
  );
};

// ==========================================
// 6. Now Building Widget
// ==========================================
const NowBuildingWidget: React.FC = () => {
  return (
    <div className={`w-[292px] h-[140px] p-4 flex flex-col justify-between select-none ${widgetClass}`}>
      <div>
        <div className="font-bold text-[10px] uppercase tracking-wider text-emerald-500 flex items-center gap-1">
          <Laptop className="w-3 h-3" />
          <span>Now Building</span>
        </div>
        <div className="text-xl font-bold mt-1 leading-tight truncate">Shaurya&apos;s MacBook</div>
        <div className="text-xs font-medium text-white/58 mt-0.5">Next.js • Tailwind • Framer</div>
      </div>
      <div className="w-full h-1.5 bg-white/14 rounded-full overflow-hidden">
        <div className="h-full bg-emerald-500 w-[75%]" />
      </div>
      <div className="text-[9px] font-bold text-right text-white/45 mt-1">75% Complete</div>
    </div>
  );
};

const DateWidget: React.FC = () => {
  const now = new Date();

  return (
    <div className={`w-[140px] h-[140px] p-4 flex flex-col justify-between select-none ${widgetClass}`}>
      <div className="text-[10px] font-bold uppercase tracking-wider text-white/55">
        {now.toLocaleDateString("en-US", { weekday: "long" })}
      </div>
      <div>
        <div className="text-5xl font-semibold leading-none tabular-nums">{now.getDate()}</div>
        <div className="mt-1 text-xs font-semibold text-white/62">
          {now.toLocaleDateString("en-US", { month: "long", year: "numeric" })}
        </div>
      </div>
    </div>
  );
};

const RecentActivityWidget: React.FC = () => {
  const items = ["PortfolioOS-v2.fig", "Karespot Strategy.pdf", "DSA Progress.md"];

  return (
    <div className={`w-[292px] min-h-[146px] p-4 select-none ${widgetClass}`}>
      <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-sky-200">
        <Activity className="w-3 h-3" />
        Recent Activity
      </div>
      <div className="mt-3 space-y-2.5">
        {items.map((item, index) => (
          <div key={item} className="flex items-center justify-between gap-3 text-xs">
            <span className="truncate font-semibold text-white/88">{item}</span>
            <span className="shrink-0 text-[10px] text-white/45">
              {index === 0 ? "Today" : index === 1 ? "Yesterday" : "Last Week"}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export const DesktopWidgets: React.FC = () => {
  return (
    <div className="absolute left-6 top-7 bottom-24 w-[304px] overflow-y-auto pr-2 pb-12 select-none pointer-events-auto flex flex-col gap-4 widgets-scrollbar z-0">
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
      <RecentActivityWidget />
    </div>
  );
};
