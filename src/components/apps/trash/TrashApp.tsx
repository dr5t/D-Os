"use client";

import React, { useState } from "react";
import { Trash2, Trash, RefreshCw, Star } from "lucide-react";

export const TrashApp: React.FC = () => {
  const [cleaned, setCleaned] = useState(false);

  const handleEmptyTrash = () => {
    setCleaned(true);
  };

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center select-none bg-neutral-100 dark:bg-[#0f0f13] text-neutral-800 dark:text-neutral-200 text-xs">
      {!cleaned ? (
        <div className="flex flex-col items-center max-w-sm gap-4">
          <div className="p-4 bg-rose-500/10 rounded-full border border-rose-500/20 text-rose-500 shadow-sm animate-bounce">
            <Trash2 className="w-10 h-10" />
          </div>
          <div>
            <h3 className="text-sm font-bold">Trash Directory</h3>
            <p className="text-xs opacity-75 mt-1.5 leading-relaxed">
              Contains temporary files, bugs, and discarded codes. Clean them to allocate workspace resources.
            </p>
          </div>
          <button
            onClick={handleEmptyTrash}
            className="py-2 px-4 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-lg transition-colors cursor-pointer flex items-center gap-1.5 shadow"
          >
            <Trash className="w-3.5 h-3.5" />
            <span>Empty Trash Bin</span>
          </button>
        </div>
      ) : (
        <div className="flex flex-col items-center max-w-sm gap-4 animate-in fade-in duration-300">
          <div className="p-4 bg-emerald-500/10 rounded-full border border-emerald-500/20 text-emerald-500 shadow-sm">
            <Star className="w-10 h-10" />
          </div>
          <div>
            <h3 className="text-sm font-bold">Workspace Cleared!</h3>
            <p className="text-xs opacity-75 mt-1.5 leading-relaxed">
              Nothing left but your worries. All temporary code bugs have been discarded.
            </p>
          </div>
          <button
            onClick={() => setCleaned(false)}
            className="py-1.5 px-3 bg-neutral-200 dark:bg-neutral-800 hover:bg-neutral-300 dark:hover:bg-neutral-700 font-bold rounded-lg transition-colors cursor-pointer flex items-center gap-1.5"
          >
            <RefreshCw className="w-3 h-3" />
            <span>Restore Trash</span>
          </button>
        </div>
      )}
    </div>
  );
};
export default TrashApp;
