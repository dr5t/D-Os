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
// 5. Date Widget
// ==========================================
const DateWidget: React.FC = () => {
  return (
    <div className="w-[140px] h-[140px] rounded-2xl p-4 flex flex-col justify-between shadow-md border border-white/10 bg-white/20 dark:bg-[#1a1a24]/40 backdrop-blur-md text-neutral-800 dark:text-neutral-100">
      <div className="text-xs font-bold text-rose-500 dark:text-rose-400 flex items-center gap-1">
        <CalendarIcon className="w-3.5 h-3.5" />
        <span>Sun Jul</span>
      </div>
      <div className="text-[52px] font-light leading-none -mt-2">12</div>
      <div className="text-[10px] opacity-75 font-medium leading-snug">
        No more events today.
      </div>
    </div>
  );
};

// ==========================================
// 6. Functional Calculator Widget
// ==========================================
const CalculatorWidget: React.FC = () => {
  const [display, setDisplay] = useState("0");
  const [equation, setEquation] = useState<string[]>([]);
  const [resetOnNext, setResetOnNext] = useState(false);

  const handleNum = (num: string) => {
    if (display === "0" || resetOnNext) {
      setDisplay(num);
      setResetOnNext(false);
    } else {
      setDisplay(display + num);
    }
  };

  const handleOp = (op: string) => {
    setEquation([display, op]);
    setResetOnNext(true);
  };

  const handleCalc = () => {
    if (equation.length < 2) return;
    const num1 = parseFloat(equation[0]);
    const num2 = parseFloat(display);
    const op = equation[1];
    let res = 0;

    if (op === "+") res = num1 + num2;
    else if (op === "-") res = num1 - num2;
    else if (op === "x") res = num1 * num2;
    else if (op === "/") res = num2 !== 0 ? num1 / num2 : 0;

    setDisplay(String(Number(res.toFixed(6))));
    setEquation([]);
    setResetOnNext(true);
  };

  const handleClear = () => {
    setDisplay("0");
    setEquation([]);
  };

  return (
    <div className="w-[140px] h-[140px] rounded-2xl p-2 flex flex-col justify-between shadow-md border border-white/10 bg-[#121214] text-white">
      <div className="text-right text-[15px] font-light tracking-wide px-1.5 truncate mt-1">
        {display}
      </div>
      <div className="grid grid-cols-4 gap-1 text-[10px] font-semibold">
        <button onClick={handleClear} className="w-6.5 h-6.5 rounded-full bg-neutral-700 hover:brightness-110 flex items-center justify-center">C</button>
        <button onClick={() => handleOp("/")} className="w-6.5 h-6.5 rounded-full bg-amber-500 hover:brightness-110 flex items-center justify-center">/</button>
        <button onClick={() => handleOp("x")} className="w-6.5 h-6.5 rounded-full bg-amber-500 hover:brightness-110 flex items-center justify-center">x</button>
        <button onClick={() => handleOp("-")} className="w-6.5 h-6.5 rounded-full bg-amber-500 hover:brightness-110 flex items-center justify-center">-</button>

        <button onClick={() => handleNum("7")} className="w-6.5 h-6.5 rounded-full bg-neutral-800 hover:brightness-110 flex items-center justify-center">7</button>
        <button onClick={() => handleNum("8")} className="w-6.5 h-6.5 rounded-full bg-neutral-800 hover:brightness-110 flex items-center justify-center">8</button>
        <button onClick={() => handleNum("9")} className="w-6.5 h-6.5 rounded-full bg-neutral-800 hover:brightness-110 flex items-center justify-center">9</button>
        <button onClick={() => handleOp("+")} className="w-6.5 h-6.5 rounded-full bg-amber-500 hover:brightness-110 flex items-center justify-center">+</button>

        <button onClick={() => handleNum("4")} className="w-6.5 h-6.5 rounded-full bg-neutral-800 hover:brightness-110 flex items-center justify-center">4</button>
        <button onClick={() => handleNum("5")} className="w-6.5 h-6.5 rounded-full bg-neutral-800 hover:brightness-110 flex items-center justify-center">5</button>
        <button onClick={() => handleNum("6")} className="w-6.5 h-6.5 rounded-full bg-neutral-800 hover:brightness-110 flex items-center justify-center">6</button>
        <button onClick={handleCalc} className="w-6.5 h-14 rounded-full bg-amber-500 hover:brightness-110 flex items-center justify-center row-span-2">=</button>

        <button onClick={() => handleNum("1")} className="w-6.5 h-6.5 rounded-full bg-neutral-800 hover:brightness-110 flex items-center justify-center">1</button>
        <button onClick={() => handleNum("2")} className="w-6.5 h-6.5 rounded-full bg-neutral-800 hover:brightness-110 flex items-center justify-center">2</button>
        <button onClick={() => handleNum("3")} className="w-6.5 h-6.5 rounded-full bg-neutral-800 hover:brightness-110 flex items-center justify-center">3</button>

        <button onClick={() => handleNum("0")} className="w-14 h-6.5 rounded-full bg-neutral-800 hover:brightness-110 flex items-center justify-start px-3 col-span-2">0</button>
        <button onClick={() => handleNum(".")} className="w-6.5 h-6.5 rounded-full bg-neutral-800 hover:brightness-110 flex items-center justify-center">.</button>
      </div>
    </div>
  );
};

// ==========================================
// 7. Contacts / Profile Widget
// ==========================================
const ContactsWidget: React.FC = () => {
  return (
    <div className="w-[140px] h-[140px] rounded-2xl p-4 flex flex-col justify-between shadow-md border border-white/10 bg-white/20 dark:bg-[#1a1a24]/40 backdrop-blur-md text-neutral-800 dark:text-neutral-100 select-none">
      <div className="flex flex-col items-center gap-1 text-center mt-1">
        <div className="w-11 h-11 rounded-full bg-indigo-500 border border-white/20 flex items-center justify-center text-white font-bold text-sm shadow">
          D
        </div>
        <span className="font-bold text-[10px] mt-1">Shaurya Tiwari</span>
        <span className="text-[8px] text-neutral-400 font-medium">Gemini Ambassador</span>
      </div>
      <div className="text-[8px] opacity-75 font-semibold text-center border-t border-neutral-500/10 pt-1.5">
        +91 9368305718
      </div>
    </div>
  );
};

// ==========================================
// 8. Stocks/DOW Widget
// ==========================================
const StocksWidget: React.FC = () => {
  return (
    <div className="w-[292px] h-[140px] rounded-2xl p-4 flex flex-col justify-between shadow-md border border-white/10 bg-white/20 dark:bg-[#1a1a24]/40 backdrop-blur-md text-neutral-800 dark:text-neutral-100 select-none">
      <div className="flex justify-between items-start">
        <div>
          <div className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            <span className="font-bold text-[10px]">DOW JONES</span>
          </div>
          <div className="text-xl font-bold leading-none mt-1">52,637</div>
          <span className="text-[9px] font-bold text-emerald-500 mt-0.5 block">+1.24% today</span>
        </div>
        <div className="w-32 h-10 flex items-end">
          {/* Simple mock SVG graph */}
          <svg className="w-full h-full text-emerald-500" viewBox="0 0 100 40">
            <path
              d="M0 35 Q 15 25, 30 28 T 60 12 T 90 8 T 100 2"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            />
          </svg>
        </div>
      </div>
      
      <div className="border-t border-neutral-500/10 pt-2 text-[9px] flex justify-between items-center opacity-85">
        <div className="font-medium truncate max-w-[200px]">
          The Economic Times: US Stock Market climbs on tech surge.
        </div>
        <ChevronRight className="w-3 h-3 text-neutral-400" />
      </div>
    </div>
  );
};

// ==========================================
// 9. Battery Widget
// ==========================================
const BatteryWidget: React.FC = () => {
  const percentage = 77;
  const radius = 28;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <div className="w-[140px] h-[140px] rounded-2xl p-4 flex flex-col justify-between shadow-md border border-white/10 bg-white/20 dark:bg-[#1a1a24]/40 backdrop-blur-md text-neutral-800 dark:text-neutral-100 select-none">
      <span className="font-bold text-[10px] uppercase tracking-wider text-neutral-400 flex items-center gap-1">
        <Laptop className="w-3.5 h-3.5 text-neutral-400" />
        <span>MacBook</span>
      </span>
      <div className="flex items-center justify-center relative my-1">
        {/* Circle track */}
        <svg className="w-18 h-18 transform -rotate-90">
          <circle
            cx="36"
            cy="36"
            r={radius}
            className="stroke-neutral-300 dark:stroke-neutral-800"
            strokeWidth="5"
            fill="transparent"
          />
          <circle
            cx="36"
            cy="36"
            r={radius}
            className="stroke-amber-500"
            strokeWidth="5"
            fill="transparent"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
          />
        </svg>
        <span className="absolute font-bold text-xs text-neutral-800 dark:text-neutral-200">{percentage}%</span>
      </div>
      <div className="text-[8px] font-semibold text-center text-amber-500">
        Battery Status: Discharging
      </div>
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
        <PhotosWidget />
        <AnalogClockWidget />
      </div>
      <WeatherWidget />
      <div className="flex gap-3">
        <CalendarGridWidget />
        <DateWidget />
      </div>
      <div className="flex gap-3">
        <CalculatorWidget />
        <ContactsWidget />
      </div>
      <StocksWidget />
      <div className="flex gap-3">
        <BatteryWidget />
        {/* Placeholder widget for grid alignment */}
        <div className="w-[140px] h-[140px] rounded-2xl border border-white/5 bg-white/5 dark:bg-[#1a1a24]/10 backdrop-blur-sm flex items-center justify-center p-3 text-center text-[9px] text-neutral-400 font-medium">
          Drag more widgets here from Sonoma Library
        </div>
      </div>
    </div>
  );
};
