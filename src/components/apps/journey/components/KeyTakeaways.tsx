import React from "react";
import { CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

interface KeyTakeawaysProps {
  items: string[];
}

export const KeyTakeaways: React.FC<KeyTakeawaysProps> = ({ items }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="bg-blue-50/50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-900/30 rounded-2xl p-6 md:p-8 my-8"
    >
      <h4 className="text-sm font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400 mb-6 flex items-center gap-2">
        <CheckCircle2 className="w-5 h-5" />
        Key Takeaways
      </h4>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {items.map((item, i) => (
          <div key={i} className="flex items-start gap-3">
            <div className="w-1.5 h-1.5 rounded-full bg-blue-500 dark:bg-blue-400 mt-2 shrink-0" />
            <p className="text-neutral-700 dark:text-neutral-300 leading-relaxed text-base">
              {item}
            </p>
          </div>
        ))}
      </div>
    </motion.div>
  );
};
