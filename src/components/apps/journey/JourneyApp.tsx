"use client";

import React, { useState } from "react";
import { BookOpen, Target, Search, Layers, ShieldAlert, Zap, BookMarked, Code } from "lucide-react";
import { motion } from "framer-motion";
import { ArchitectureDiagram } from "./components/ArchitectureDiagram";
import { FeatureShowcase } from "./components/FeatureShowcase";
import { KeyTakeaways } from "./components/KeyTakeaways";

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
      <div className="w-[260px] shrink-0 border-r border-neutral-200 dark:border-neutral-800 bg-neutral-50/80 dark:bg-neutral-900/80 backdrop-blur-md flex flex-col z-10">
        <div className="p-6 pb-2">
          <div className="flex items-center gap-2 text-neutral-500 mb-6 font-medium text-[11px] tracking-widest uppercase">
            <BookOpen className="w-4 h-4" />
            <span>Case Study</span>
          </div>
          <h2 className="text-xl font-bold tracking-tight mb-6">How I Built This MacBook</h2>
        </div>
        <div className="flex-1 overflow-y-auto px-4 pb-6 space-y-1">
          {SECTIONS.map((section) => (
            <button
              key={section.id}
              onClick={() => scrollTo(section.id)}
              className={`w-full flex items-center gap-3 px-3 py-2 text-[13px] rounded-lg transition-all text-left ${
                activeSection === section.id
                  ? "bg-blue-500 text-white font-medium shadow-sm shadow-blue-500/20"
                  : "hover:bg-neutral-200/60 dark:hover:bg-neutral-800/60 text-neutral-600 dark:text-neutral-400 font-medium"
              }`}
            >
              {section.icon}
              {section.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 h-full overflow-y-auto scroll-smooth" onScrollCapture={handleScroll}>
        <div className="max-w-[900px] mx-auto px-12 py-16 pb-32 space-y-24">
          
          {/* Header */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6 pt-8"
          >
            <h1 className="text-5xl font-extrabold tracking-tight">Building Portfolio OS</h1>
            <p className="text-2xl text-neutral-500 dark:text-neutral-400 font-light leading-snug">
              Transforming a traditional developer portfolio into an interactive, native-feeling macOS experience built on Next.js, Zustand, and Framer Motion.
            </p>
          </motion.div>

          <hr className="border-neutral-200 dark:border-neutral-800" />

          {/* Section: Vision */}
          <section id="vision" className="scroll-mt-12">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="space-y-8">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-xl">
                  <Target className="w-6 h-6" />
                </div>
                <h2 className="text-3xl font-bold tracking-tight">The Vision</h2>
              </div>
              <p className="text-xl leading-relaxed text-neutral-700 dark:text-neutral-300">
                When a recruiter or engineering manager opens a portfolio, they make a judgment within seconds. Standard card-based portfolios are functional but forgettable. I wanted to build an experience that forces the user to pause, engage, and realize they aren&apos;t just looking at a website—they are interacting with a highly polished software product.
              </p>
              
              <FeatureShowcase 
                title="Apple-Level Micro-Polish"
                description="The goal was strict. It couldn't just look like macOS; it had to feel like it. The springs, the blurs, the global shortcuts, and the state management all had to replicate a native operating system running inside a browser."
                imageSrc=""
              />

              <KeyTakeaways items={[
                "First impressions dictate engagement metrics.",
                "Simulating native OS physics requires bypassing standard web animation limits.",
                "A portfolio should demonstrate engineering depth implicitly through interaction."
              ]} />
            </motion.div>
          </section>

          {/* Section: Research */}
          <section id="research" className="scroll-mt-12">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="space-y-8">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-xl">
                  <Search className="w-6 h-6" />
                </div>
                <h2 className="text-3xl font-bold tracking-tight">Research & Planning</h2>
              </div>
              <p className="text-xl leading-relaxed text-neutral-700 dark:text-neutral-300">
                Before writing any code, I analyzed the macOS Human Interface Guidelines. I studied how native windows cast shadows based on their active state, the exact cubic-bezier curves used in Mission Control animations, and how backdrop filters stack.
              </p>
              <ul className="list-disc pl-6 space-y-4 text-lg text-neutral-600 dark:text-neutral-400 marker:text-neutral-300 dark:marker:text-neutral-700">
                <li><strong className="text-neutral-800 dark:text-neutral-200">Motion Physics:</strong> macOS rarely uses linear animations. Everything relies on damped springs and specific easings (e.g., <code>[0.25, 1, 0.5, 1]</code>).</li>
                <li><strong className="text-neutral-800 dark:text-neutral-200">Layering:</strong> A Z-index management system was required to ensure the focused window always stays on top, while background windows dim their borders and drop their shadow opacity.</li>
                <li><strong className="text-neutral-800 dark:text-neutral-200">Persistence:</strong> An OS feels broken if it resets on reload. LocalStorage was planned as the persistent memory layer.</li>
              </ul>
            </motion.div>
          </section>

          {/* Section: Architecture */}
          <section id="architecture" className="scroll-mt-12">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="space-y-8">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 rounded-xl">
                  <Layers className="w-6 h-6" />
                </div>
                <h2 className="text-3xl font-bold tracking-tight">Architecture</h2>
              </div>
              <p className="text-xl leading-relaxed text-neutral-700 dark:text-neutral-300">
                The OS is built on a unidirectional data flow powered by <strong>Zustand</strong>. Rather than prop-drilling window states or using complex Context providers, the <code>WorkspaceStore</code> acts as the OS kernel.
              </p>
              
              <ArchitectureDiagram />

              <p className="text-xl leading-relaxed text-neutral-700 dark:text-neutral-300">
                The UI layer reads from this store. When a user presses <code>F3</code>, the store toggles <code>missionControlOpen</code>. React automatically re-renders the <code>WindowManager</code>, which calculates the grid, passes new transforms to the Windows, and Framer Motion handles the interpolation seamlessly.
              </p>
            </motion.div>
          </section>

          {/* Section: Challenges */}
          <section id="challenges" className="scroll-mt-12">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="space-y-8">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-xl">
                  <ShieldAlert className="w-6 h-6" />
                </div>
                <h2 className="text-3xl font-bold tracking-tight">Technical Challenges</h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-red-50/50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/30 p-8 rounded-2xl">
                  <h3 className="font-bold text-lg text-red-800 dark:text-red-400 mb-4">1. The Cascading Render Problem</h3>
                  <div className="space-y-4 text-base">
                    <p className="text-neutral-700 dark:text-neutral-300">
                      <strong className="text-red-900 dark:text-red-300">Issue:</strong> Initially, dragging windows and updating their state in Zustand caused massive re-renders across all desktop icons and background components, dropping framerates below 30fps.
                    </p>
                    <p className="text-neutral-700 dark:text-neutral-300">
                      <strong className="text-emerald-700 dark:text-emerald-400">Solution:</strong> Debounced the state writes and moved pure layout animations out of React state and into a controlled library (react-rnd). The store is only updated when the drag ends.
                    </p>
                  </div>
                </div>

                <div className="bg-red-50/50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/30 p-8 rounded-2xl">
                  <h3 className="font-bold text-lg text-red-800 dark:text-red-400 mb-4">2. Mission Control Grid Layout</h3>
                  <div className="space-y-4 text-base">
                    <p className="text-neutral-700 dark:text-neutral-300">
                      <strong className="text-red-900 dark:text-red-300">Issue:</strong> How to dynamically scale and position N windows into a grid without knowing the viewport size at render time.
                    </p>
                    <p className="text-neutral-700 dark:text-neutral-300">
                      <strong className="text-emerald-700 dark:text-emerald-400">Solution:</strong> Built a dynamic grid calculator that computes columns <code>ceil(sqrt(N))</code> and rows, calculates a scale factor to fit the cell, and passes a layout transform to Framer Motion for execution.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </section>

          {/* Section: Performance */}
          <section id="performance" className="scroll-mt-12">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="space-y-8">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 rounded-xl">
                  <Zap className="w-6 h-6" />
                </div>
                <h2 className="text-3xl font-bold tracking-tight">Performance Optimizations</h2>
              </div>
              <p className="text-xl leading-relaxed text-neutral-700 dark:text-neutral-300">
                Achieving 60fps in a DOM-heavy application mimicking an OS required strict optimization:
              </p>
              
              <div className="space-y-6 mt-8">
                {[
                  { title: "Backdrop Filters", desc: "backdrop-blur is extremely expensive. Blurs are disabled during heavy window dragging and re-enabled post-interaction." },
                  { title: "Pointer Events", desc: "When Mission Control is active, all pointer events on background layers are set to none to prevent the browser from calculating hit tests on obscured elements." },
                  { title: "AnimatePresence", desc: "Apps are dynamically unmounted when closed, rather than hidden, keeping the DOM node count minimal." }
                ].map((perf, i) => (
                  <div key={i} className="flex gap-4 items-start">
                    <div className="w-8 h-8 rounded-full bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center shrink-0 mt-1 text-amber-600 dark:text-amber-400 font-bold text-sm">
                      {i + 1}
                    </div>
                    <div>
                      <h4 className="text-lg font-bold mb-1">{perf.title}</h4>
                      <p className="text-neutral-600 dark:text-neutral-400 text-lg leading-relaxed">{perf.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </section>

          {/* Section: Custom Components */}
          <section id="custom" className="scroll-mt-12">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="space-y-8">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-xl">
                  <Code className="w-6 h-6" />
                </div>
                <h2 className="text-3xl font-bold tracking-tight">Custom Components</h2>
              </div>
              <p className="text-xl leading-relaxed text-neutral-700 dark:text-neutral-300">
                Standard UI libraries weren&apos;t enough. I built several custom components from scratch to match the exact Apple aesthetic.
              </p>
              
              <FeatureShowcase 
                title="Control Center"
                description="A complex nested state machine with interactive sliders, toggle clusters, and expanding sub-menus mimicking iOS and macOS exactly."
                imageSrc=""
                reverse
              />

              <FeatureShowcase 
                title="Context-Aware MenuBar"
                description="A dynamic registry that changes the Menu Bar options and global keyboard shortcuts based on the currently focused application window."
                imageSrc=""
              />
            </motion.div>
          </section>

          {/* Section: Lessons */}
          <section id="lessons" className="scroll-mt-12">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="space-y-8">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-pink-100 dark:bg-pink-900/30 text-pink-600 dark:text-pink-400 rounded-xl">
                  <BookMarked className="w-6 h-6" />
                </div>
                <h2 className="text-3xl font-bold tracking-tight">Lessons Learned</h2>
              </div>
              <p className="text-xl leading-relaxed text-neutral-700 dark:text-neutral-300">
                Building a portfolio OS is a masterclass in front-end architecture. The biggest takeaway was understanding the balance between declarative React state and imperative DOM mutations for performance.
              </p>
              
              <KeyTakeaways items={[
                "React state should not be used for 60fps animations unless heavily optimized with refs or Framer Motion.",
                "Zustand's transient updates (subscribing without re-rendering) are essential for large-scale UI architecture.",
                "If I were to rebuild this, I would rely even heavier on CSS variables for thematic scaling rather than recalculating sizes in JS."
              ]} />
            </motion.div>
          </section>

        </div>
      </div>
    </div>
  );
};
