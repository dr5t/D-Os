"use client";

import React, { useState } from "react";
import { ChevronLeft, Folder, Maximize2 } from "lucide-react";
import Image from "next/image";

interface Photo {
  id: string;
  url: string;
  caption: string;
}

const ALBUMS_DATA: Record<string, Photo[]> = {
  Hackathons: [
    { id: "h1", url: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=600&auto=format&fit=crop&q=80", caption: "EduChain Hackathon at NIT Jamshedpur" },
    { id: "h2", url: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=600&auto=format&fit=crop&q=80", caption: "Google Lakecity Hackathon उदयपुर" },
    { id: "h3", url: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&auto=format&fit=crop&q=80", caption: "Mockup:Design Hackathon IIT Roorkee" },
  ],
  "College Events": [
    { id: "c1", url: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&auto=format&fit=crop&q=80", caption: "IT-UTSAV 4.0 Launch Sequence" },
    { id: "c2", url: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=600&auto=format&fit=crop&q=80", caption: "Uttaranchal University Tech Meet" },
  ],
  "Esports Tournaments": [
    { id: "e1", url: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=600&auto=format&fit=crop&q=80", caption: "BGMI Campus Tournament Finals" },
  ],
  Certificates: [
    { id: "crt1", url: "https://images.unsplash.com/photo-1589330694653-ded6df53f7ee?w=600&auto=format&fit=crop&q=80", caption: "AWS Cloud Practitioner Certification" },
    { id: "crt2", url: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=600&auto=format&fit=crop&q=80", caption: "Google Gemini Ambassador Certificate" },
  ],
  "Personal Highlights": [
    { id: "p1", url: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&auto=format&fit=crop&q=80", caption: "Developer workspace coding session" },
    { id: "p2", url: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&auto=format&fit=crop&q=80", caption: "Zsh configuration customize setup" },
  ]
};

export const PhotosApp: React.FC = () => {
  const [selectedAlbum, setSelectedAlbum] = useState<string | null>(null);
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);

  const handleBackToAlbums = () => {
    setSelectedAlbum(null);
  };

  return (
    <div className="w-full h-full flex flex-col text-neutral-800 dark:text-neutral-200 text-xs select-none bg-neutral-100 dark:bg-[#0f0f13]">
      {/* App Toolbar Header */}
      <div className="h-10 bg-neutral-200/50 dark:bg-neutral-900/60 border-b border-neutral-300/30 dark:border-neutral-800/40 flex items-center px-4 gap-3 shrink-0">
        {selectedAlbum && (
          <button
            onClick={handleBackToAlbums}
            className="flex items-center gap-1 px-2.5 py-1 rounded bg-neutral-300/50 dark:bg-neutral-800/40 hover:bg-neutral-300 dark:hover:bg-neutral-700 cursor-pointer font-bold transition-colors"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            <span>Library</span>
          </button>
        )}
        <span className="font-bold">
          {selectedAlbum ? `Photos > ${selectedAlbum}` : "Photo Library"}
        </span>
      </div>

      {/* Main Panel Content */}
      <div className="flex-1 overflow-auto p-5">
        {!selectedAlbum ? (
          /* Album selector grid */
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
            {Object.keys(ALBUMS_DATA).map((albumName) => {
              const albumPhotos = ALBUMS_DATA[albumName];
              const coverUrl = albumPhotos[0]?.url || "";
              
              return (
                <div
                  key={albumName}
                  onClick={() => setSelectedAlbum(albumName)}
                  className="flex flex-col items-center gap-2 p-3 bg-white dark:bg-[#1a1a24] border border-neutral-200 dark:border-neutral-800/55 rounded-xl shadow-sm cursor-pointer hover:scale-105 active:scale-95 transition-all duration-200 group"
                >
                  <div className="w-full aspect-square bg-neutral-300 dark:bg-neutral-800 rounded-lg overflow-hidden relative shadow">
                    {coverUrl ? (
                      <Image
                        src={coverUrl}
                        alt={albumName}
                        fill
                        unoptimized
                        className="w-full h-full object-cover group-hover:brightness-110 transition-all duration-300"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <Folder className="w-10 h-10 text-neutral-400" />
                      </div>
                    )}
                  </div>
                  <span className="font-bold text-center leading-tight truncate w-full px-1">
                    {albumName}
                  </span>
                  <span className="text-[10px] opacity-60">
                    {albumPhotos.length} photos
                  </span>
                </div>
              );
            })}
          </div>
        ) : (
          /* Photos grid in album */
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {ALBUMS_DATA[selectedAlbum]?.map((photo) => (
              <div
                key={photo.id}
                onClick={() => setSelectedPhoto(photo)}
                className="flex flex-col bg-white dark:bg-[#1a1a24] border border-neutral-200 dark:border-neutral-800/55 p-2 rounded-xl shadow-sm cursor-pointer hover:scale-103 transition-all group relative"
              >
                <div className="w-full aspect-video rounded-lg overflow-hidden relative bg-neutral-300 dark:bg-neutral-800">
                  <Image
                    src={photo.url}
                    alt={photo.caption}
                    fill
                    unoptimized
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute right-2 bottom-2 p-1 bg-black/60 backdrop-blur rounded text-white opacity-0 group-hover:opacity-100 transition-opacity">
                    <Maximize2 className="w-3 h-3" />
                  </div>
                </div>
                <span className="text-[10px] font-semibold truncate mt-2 opacity-80 pl-1 leading-snug">
                  {photo.caption}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Focus Photo Fullscreen Modal Overlay */}
      {selectedPhoto && (
        <div
          onClick={() => setSelectedPhoto(null)}
          className="fixed inset-0 bg-black/85 backdrop-blur-md z-[60] flex flex-col justify-between p-6 pointer-events-auto cursor-default"
        >
          {/* Top toolbar */}
          <div className="flex justify-between items-center text-white select-none">
            <span className="text-xs font-bold">{selectedPhoto.caption}</span>
            <button
              onClick={() => setSelectedPhoto(null)}
              className="px-3 py-1.5 bg-white/10 hover:bg-white/20 border border-white/15 rounded-lg text-xs font-bold transition-colors cursor-pointer"
            >
              Close Viewer
            </button>
          </div>

          {/* Centered Image */}
          <div className="flex-1 flex items-center justify-center p-4">
            <Image
              src={selectedPhoto.url}
              alt={selectedPhoto.caption}
              fill
              unoptimized
              className="max-w-[90%] max-h-[85vh] object-contain rounded-sm shadow-2xl"
            />
          </div>

          {/* Bottom space/caption */}
          <div className="text-center text-neutral-400 text-xs select-none">
            Dr-D OS Photos Engine. Unsplash High Resolution Asset.
          </div>
        </div>
      )}
    </div>
  );
};
export default PhotosApp;
