import React from "react";
import { motion } from "framer-motion";

interface FeatureShowcaseProps {
  title: string;
  description: string;
  imageSrc: string;
  reverse?: boolean;
}

export const FeatureShowcase: React.FC<FeatureShowcaseProps> = ({ title, description, imageSrc, reverse }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
      className={`flex flex-col ${reverse ? 'md:flex-row-reverse' : 'md:flex-row'} gap-10 items-center my-16`}
    >
      <div className="w-full md:w-1/2 space-y-4">
        <h3 className="text-2xl font-bold tracking-tight">{title}</h3>
        <p className="text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed">
          {description}
        </p>
      </div>
      <div className="w-full md:w-1/2">
        <div className="rounded-2xl overflow-hidden border border-neutral-200 dark:border-neutral-800 shadow-2xl bg-neutral-100 dark:bg-neutral-900 aspect-video relative flex items-center justify-center">
          {imageSrc ? (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={imageSrc} alt={title} className="w-full h-full object-cover" />
            </>
          ) : (
            <div className="text-neutral-400 font-medium">Screenshot Placeholder</div>
          )}
        </div>
      </div>
    </motion.div>
  );
};
