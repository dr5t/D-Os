"use client";

import React from "react";
import { Folder, Image as ImageIcon } from "lucide-react";
import { useWorkspaceStore } from "@/stores/workspace-store";

interface PhotoAlbum {
  title: string;
  count: number;
  color: string;
}

export const PhotosSection: React.FC = () => {
  const openApp = useWorkspaceStore((state) => state.openApp);

  const albums: PhotoAlbum[] = [
    { title: "Hackathons", count: 8, color: "text-indigo-500" },
    { title: "College Events", count: 12, color: "text-emerald-500" },
    { title: "Esports Tournaments", count: 6, color: "text-rose-500" },
    { title: "Certificates", count: 15, color: "text-amber-500" },
    { title: "Personal Highlights", count: 10, color: "text-sky-500" },
  ];

  const handleLaunchPhotos = () => {
    openApp("photos");
  };

  return (
    <div className="flex flex-col gap-5 p-2 max-w-2xl text-sm">
      <div className="flex justify-between items-center">
        <h3 className="font-bold text-xs uppercase tracking-wider text-neutral-500">
          Photo Library Albums
        </h3>
        <button
          onClick={handleLaunchPhotos}
          className="text-xs font-bold text-indigo-500 hover:text-indigo-600 transition-colors flex items-center gap-1.5 cursor-pointer"
        >
          <ImageIcon className="w-3.5 h-3.5" />
          <span>Launch Photos App</span>
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
        {albums.map((album, idx) => (
          <div
            key={idx}
            onDoubleClick={handleLaunchPhotos}
            className="flex flex-col items-center gap-2 p-4 rounded-xl hover:bg-neutral-200/50 dark:hover:bg-neutral-800/40 cursor-pointer text-center group transition-colors border border-transparent hover:border-neutral-200/30 dark:hover:border-neutral-800/30"
          >
            <div className="relative transform group-hover:scale-105 transition-transform duration-200">
              <Folder className={`w-14 h-14 ${album.color} fill-current opacity-85`} />
              <ImageIcon className="absolute inset-0 m-auto w-5 h-5 text-white/90 drop-shadow" />
            </div>
            <span className="text-xs font-semibold leading-tight">{album.title}</span>
            <span className="text-[10px] opacity-60">{album.count} items</span>
          </div>
        ))}
      </div>
    </div>
  );
};
export default PhotosSection;
