"use client";

import React, { useState } from "react";
import { BookOpen, Target, Search, Layers, ShieldAlert, Zap, BookMarked, Code } from "lucide-react";

const SECTIONS = [
  { id: "vision", label: "Vision", icon: <Target className="w-4 h-4" /> },
  { id: "research", label: "Research", icon: <Search className="w-4 h-4" /> },
  { id: "architecture", label: "Architecture", icon: <Layers className="w-4 h-4" /> },
  { id: "challenges", label: "Challenges", icon: <ShieldAlert className="w-4 h-4" /> },
  { id: "performance", label: "Performance", icon: <Zap className="w-4 h-4" /> },
  { id: "custom", label: "Custom Components", icon: <Code className="w-4 h-4" /> },
  { id: "lessons", label: "Lessons Learned", icon: <BookMarked className="w-4 h-4" /> },
];

export const JourneyApp: React.FC = () => {
  const [activeSection, setActiveSection] = useState("vision");

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const container = e.currentTarget;
    const scrollPosition = container.scrollTop;

    // A simple threshold-based scroll spy
    for (let i = SECTIONS.length - 1; i >= 0; i--) {
      const el = document.getElementById(SECTIONS[i].id);
      if (el && el.offsetTop <= scrollPosition + 150) {
        setActiveSection(SECTIONS[i].id);
        break;
      }
    }
  };

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="w-full h-full flex bg-white dark:bg-neutral-900 text-neutral-800 dark:text-neutral-200">
      {/* Sidebar Navigation */}
      <div className="w-64 shrink-0 border-r border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/50 flex flex-col">
        <div className="p-5 pb-2">
          <div className="flex items-center gap-2 text-neutral-500 mb-6 font-medium text-xs tracking-wider uppercase">
            <BookOpen className="w-4 h-4" />
            <span>Case Study</span>
          </div>
          <h2 className="text-xl font-bold tracking-tight mb-6">How I Built This MacBook</h2>
        </div>
        <div className="flex-1 overflow-y-auto px-3 pb-6 space-y-1">
          {SECTIONS.map((section) => (
            <button
              key={section.id}
              onClick={() => scrollTo(section.id)}
              className={`w-full flex items-center gap-3 px-3 py-2 text-sm rounded-lg transition-colors text-left ${
                activeSection === section.id
                  ? "bg-blue-500 text-white font-medium shadow-sm"
                  : "hover:bg-neutral-200 dark:hover:bg-neutral-800 text-neutral-600 dark:text-neutral-400"
              }`}
            >
              {section.icon}
              {section.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 h-full overflow-y-auto" onScrollCapture={handleScroll}>
        <div className="max-w-3xl mx-auto px-10 py-12 pb-24 space-y-16">
          
          {/* Header */}
          <div className="space-y-4">
            <h1 className="text-4xl font-extrabold tracking-tight">Building Portfolio OS</h1>
            <p className="text-xl text-neutral-500 dark:text-neutral-400 font-light leading-relaxed">
              Transforming a traditional developer portfolio into an interactive, native-feeling macOS experience built on Next.js, Zustand, and Framer Motion.
            </p>
          </div>

          <hr className="border-neutral-200 dark:border-neutral-800" />

          {/* Section: Vision */}
          <section id="vision" className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-lg">
                <Target className="w-5 h-5" />
              </div>
              <h2 className="text-2xl font-bold">The Vision</h2>
            </div>
            <p className="text-base leading-relaxed">
              When a recruiter or engineering manager opens a portfolio, they make a judgment within seconds. Standard card-based portfolios are functional but forgettable. I wanted to build an experience that forces the user to pause, engage, and realize they aren&apos;t just looking at a website—they are interacting with a highly polished software product.
            </p>
            <p className="text-base leading-relaxed">
              The goal was strict: <strong>Apple-level micro-polish.</strong> It couldn&apos;t just look like macOS; it had to <i>feel</i> like it. The springs, the blurs, the global shortcuts, and the state management all had to replicate a native operating system running inside a browser.
            </p>
          </section>

          {/* Section: Research */}
          <section id="research" className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-lg">
                <Search className="w-5 h-5" />
              </div>
              <h2 className="text-2xl font-bold">Research & Planning</h2>
            </div>
            <p className="text-base leading-relaxed">
              Before writing any code, I analyzed the macOS Human Interface Guidelines. I studied how native windows cast shadows based on their active state, the exact cubic-bezier curves used in Mission Control animations, and how backdrop filters stack.
            </p>
            <ul className="list-disc pl-5 space-y-2 text-neutral-600 dark:text-neutral-400">
              <li><strong>Motion Physics:</strong> macOS rarely uses linear animations. Everything relies on damped springs and specific easings (e.g., <code>[0.25, 1, 0.5, 1]</code>).</li>
              <li><strong>Layering:</strong> A Z-index management system was required to ensure the focused window always stays on top, while background windows dim their borders and drop their shadow opacity.</li>
              <li><strong>Persistence:</strong> An OS feels broken if it resets on reload. LocalStorage was planned as the persistent memory layer.</li>
            </ul>
          </section>

          {/* Section: Architecture */}
          <section id="architecture" className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 rounded-lg">
                <Layers className="w-5 h-5" />
              </div>
              <h2 className="text-2xl font-bold">Architecture</h2>
            </div>
            <p className="text-base leading-relaxed">
              The OS is built on a unidirectional data flow powered by <strong>Zustand</strong>. Rather than prop-drilling window states or using complex Context providers, the <code>WorkspaceStore</code> acts as the OS kernel.
            </p>
            
            <div className="bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 p-6 rounded-xl font-mono text-sm overflow-x-auto">
              <div className="flex flex-col gap-2">
                <div className="text-emerald-500 font-bold">WorkspaceStore (The Kernel)</div>
                <div className="ml-4 pl-4 border-l-2 border-neutral-300 dark:border-neutral-700 space-y-1">
                  <div>├── Windows[] (x, y, width, height, isMaximized)</div>
                  <div>├── activeAppId</div>
                  <div>├── missionControlOpen</div>
                  <div>└── setWallpaper()</div>
                </div>
              </div>
            </div>

            <p className="text-base leading-relaxed">
              The UI layer reads from this store. When a user presses <code>F3</code>, the store toggles <code>missionControlOpen</code>. React automatically re-renders the <code>WindowManager</code>, which calculates the grid, passes new transforms to the Windows, and Framer Motion handles the interpolation.
            </p>
          </section>

          {/* Section: Challenges */}
          <section id="challenges" className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-lg">
                <ShieldAlert className="w-5 h-5" />
              </div>
              <h2 className="text-2xl font-bold">Technical Challenges</h2>
            </div>
            
            <div className="space-y-4">
              <div className="bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/30 p-5 rounded-xl">
                <h3 className="font-bold text-red-800 dark:text-red-400 mb-2">1. The Cascading Render Problem</h3>
                <p className="text-sm">
                  <strong>Issue:</strong> Initially, dragging windows and updating their state in Zustand caused massive re-renders across all desktop icons and background components, dropping framerates below 30fps.
                  <br /><br />
                  <strong>Solution:</strong> Debounced the state writes and moved pure layout animations (like window dragging) out of React state and into a controlled library (react-rnd). The store is only updated when the drag ends.
                </p>
              </div>

              <div className="bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/30 p-5 rounded-xl">
                <h3 className="font-bold text-red-800 dark:text-red-400 mb-2">2. Mission Control Grid Layout</h3>
                <p className="text-sm">
                  <strong>Issue:</strong> How to dynamically scale and position N windows into a grid without knowing the viewport size at render time.
                  <br /><br />
                  <strong>Solution:</strong> Built a dynamic grid calculator that computes columns <code>ceil(sqrt(N))</code> and rows, calculates a scale factor to fit the cell, and passes a layout transform to Framer Motion for execution.
                </p>
              </div>
            </div>
          </section>

          {/* Section: Performance */}
          <section id="performance" className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 rounded-lg">
                <Zap className="w-5 h-5" />
              </div>
              <h2 className="text-2xl font-bold">Performance Optimizations</h2>
            </div>
            <p className="text-base leading-relaxed">
              Achieving 60fps in a DOM-heavy application mimicking an OS required strict optimization:
            </p>
            <ul className="list-disc pl-5 space-y-3 text-neutral-600 dark:text-neutral-400">
              <li><strong>Backdrop Filters:</strong> <code>backdrop-blur</code> is extremely expensive. Blurs are disabled during heavy window dragging and re-enabled post-interaction.</li>
              <li><strong>Pointer Events:</strong> When Mission Control is active, all pointer events on background layers are set to <code>none</code> to prevent the browser from calculating hit tests on obscured elements.</li>
              <li><strong>AnimatePresence:</strong> Apps are dynamically unmounted when closed, rather than hidden, keeping the DOM node count minimal.</li>
            </ul>
          </section>

          {/* Section: Custom Components */}
          <section id="custom" className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-lg">
                <Code className="w-5 h-5" />
              </div>
              <h2 className="text-2xl font-bold">Custom Components</h2>
            </div>
            <p className="text-base leading-relaxed">
              Standard UI libraries weren&apos;t enough. I built several custom components from scratch:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 border border-neutral-200 dark:border-neutral-800 rounded-lg bg-white dark:bg-neutral-900">
                <h4 className="font-bold mb-1">Control Center</h4>
                <p className="text-sm text-neutral-500">A complex nested state machine with interactive sliders and toggle clusters mimicking iOS/macOS.</p>
              </div>
              <div className="p-4 border border-neutral-200 dark:border-neutral-800 rounded-lg bg-white dark:bg-neutral-900">
                <h4 className="font-bold mb-1">MenuBar Registry</h4>
                <p className="text-sm text-neutral-500">A dynamic context-aware menu bar that changes its options based on the currently focused app.</p>
              </div>
            </div>
          </section>

          {/* Section: Lessons */}
          <section id="lessons" className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-pink-100 dark:bg-pink-900/30 text-pink-600 dark:text-pink-400 rounded-lg">
                <BookMarked className="w-5 h-5" />
              </div>
              <h2 className="text-2xl font-bold">Lessons Learned</h2>
            </div>
            <p className="text-base leading-relaxed">
              Building a portfolio OS is a masterclass in front-end architecture. The biggest takeaway was understanding the balance between declarative React state and imperative DOM mutations for performance.
            </p>
            <p className="text-base leading-relaxed">
              If I were to rebuild this, I would rely even heavier on CSS variables for thematic scaling rather than recalculating sizes in JS, and potentially explore WebGL for the backdrop filters to offload work from the main thread entirely.
            </p>
          </section>

        </div>
      </div>
    </div>
  );
};
