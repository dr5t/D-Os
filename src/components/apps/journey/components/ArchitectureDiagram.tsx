import React from "react";
import { Layers, Database, Layout, Server, Zap, MousePointerClick } from "lucide-react";
import { motion } from "framer-motion";

export const ArchitectureDiagram: React.FC = () => {
  return (
    <div className="my-10 p-6 sm:p-10 rounded-2xl bg-neutral-50 dark:bg-neutral-900/50 border border-neutral-200 dark:border-neutral-800 shadow-sm relative overflow-hidden">
      {/* Decorative Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      
      <div className="relative z-10">
        <h3 className="text-xl font-semibold mb-8 text-center tracking-tight">System Architecture</h3>
        
        <div className="flex flex-col lg:flex-row gap-6 items-center justify-center">
          
          {/* User Interaction Layer */}
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center gap-3 w-full lg:w-1/3"
          >
            <div className="w-full bg-white dark:bg-neutral-800 rounded-xl p-5 border border-neutral-200 dark:border-neutral-700 shadow-sm flex flex-col items-center">
              <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center mb-3">
                <Layout className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
              <h4 className="font-semibold text-[15px]">Presentation Layer</h4>
              <p className="text-xs text-neutral-500 text-center mt-1">Next.js App Router & React Components</p>
            </div>
            
            <div className="h-6 border-l-2 border-dashed border-neutral-300 dark:border-neutral-600 lg:hidden"></div>
            
            <div className="w-full bg-white dark:bg-neutral-800 rounded-xl p-5 border border-neutral-200 dark:border-neutral-700 shadow-sm flex flex-col items-center">
              <div className="w-12 h-12 rounded-full bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center mb-3">
                <Zap className="w-6 h-6 text-purple-600 dark:text-purple-400" />
              </div>
              <h4 className="font-semibold text-[15px]">Animation Engine</h4>
              <p className="text-xs text-neutral-500 text-center mt-1">Framer Motion (Layout & Springs)</p>
            </div>
          </motion.div>

          {/* Connectors */}
          <div className="hidden lg:flex w-12 border-t-2 border-dashed border-neutral-300 dark:border-neutral-600"></div>
          <div className="h-6 border-l-2 border-dashed border-neutral-300 dark:border-neutral-600 lg:hidden"></div>

          {/* State Layer */}
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-col items-center w-full lg:w-1/3"
          >
            <div className="w-full bg-blue-500 dark:bg-blue-600 text-white rounded-xl p-6 shadow-md flex flex-col items-center relative overflow-hidden">
              <div className="absolute -right-4 -top-4 opacity-10">
                <Database className="w-24 h-24" />
              </div>
              <div className="relative z-10 flex flex-col items-center">
                <Database className="w-8 h-8 mb-3 text-blue-100" />
                <h4 className="font-bold text-lg">Zustand Stores</h4>
                <p className="text-sm text-blue-100 text-center mt-2 leading-snug">
                  Centralized state management for Window hierarchy, Dock, and System settings.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Connectors */}
          <div className="hidden lg:flex w-12 border-t-2 border-dashed border-neutral-300 dark:border-neutral-600"></div>
          <div className="h-6 border-l-2 border-dashed border-neutral-300 dark:border-neutral-600 lg:hidden"></div>

          {/* Data Layer */}
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col items-center gap-3 w-full lg:w-1/3"
          >
            <div className="w-full bg-white dark:bg-neutral-800 rounded-xl p-5 border border-neutral-200 dark:border-neutral-700 shadow-sm flex flex-col items-center">
              <div className="w-12 h-12 rounded-full bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center mb-3">
                <Layers className="w-6 h-6 text-orange-600 dark:text-orange-400" />
              </div>
              <h4 className="font-semibold text-[15px]">Data Sources</h4>
              <p className="text-xs text-neutral-500 text-center mt-1">Static JSON / TS Data Registries</p>
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
};
