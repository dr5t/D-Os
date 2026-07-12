"use client";

import React, { useState } from "react";
import { SOCIALS } from "@/data/portfolio-data";
import { Grid as GridIcon, Film, Heart, MessageCircle, ExternalLink } from "lucide-react";
import Image from "next/image";
import { InstagramIcon } from "@/components/icons/BrandIcons";

interface InstaPost {
  id: string;
  url: string;
  likes: number;
  comments: number;
  caption: string;
}

export const InstagramApp: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"posts" | "reels">("posts");
  const [hoveredPost, setHoveredPost] = useState<string | null>(null);

  const posts: InstaPost[] = [
    { id: "i1", url: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=500&auto=format&fit=crop&q=80", likes: 124, comments: 18, caption: "Winner of campus esports cup!" },
    { id: "i2", url: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=500&auto=format&fit=crop&q=80", likes: 89, comments: 5, caption: "Onboarding campus leads at Google" },
    { id: "i3", url: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=500&auto=format&fit=crop&q=80", likes: 210, comments: 24, caption: "AWS hackathon submission setup" },
    { id: "i4", url: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=500&auto=format&fit=crop&q=80", likes: 145, comments: 12, caption: "Esports league tournament finals" },
    { id: "i5", url: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=500&auto=format&fit=crop&q=80", likes: 302, comments: 45, caption: "Mac setup customization zsh config" },
    { id: "i6", url: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=500&auto=format&fit=crop&q=80", likes: 98, comments: 3, caption: "Uttaranchal University tech summit" },
  ];

  return (
    <div className="w-full h-full flex flex-col text-neutral-800 dark:text-neutral-200 text-xs select-none bg-white dark:bg-[#0a0a0d] overflow-y-auto">
      
      {/* Instagram Profile Header */}
      <div className="px-6 py-8 border-b border-neutral-200 dark:border-neutral-850 flex flex-col sm:flex-row items-center gap-6 md:gap-12 shrink-0">
        {/* Avatar */}
        <div className="w-20 h-20 rounded-full p-0.5 bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 flex items-center justify-center shrink-0">
          <div className="w-full h-full rounded-full bg-white dark:bg-neutral-900 border-2 border-white dark:border-neutral-900 flex items-center justify-center font-bold text-xl text-neutral-800 dark:text-white">
            <InstagramIcon className="w-8 h-8 text-pink-500" />
          </div>
        </div>

        {/* Profile Statistics */}
        <div className="flex-1 flex flex-col gap-3.5 text-center sm:text-left">
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <h3 className="text-base font-bold tracking-tight">dr.5_t</h3>
            <div className="flex gap-2">
              <a
                href={SOCIALS.instagram}
                target="_blank"
                rel="noreferrer"
                className="py-1 px-3 bg-neutral-100 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-750 font-bold rounded-lg transition-colors flex items-center gap-1 cursor-pointer hover:bg-neutral-200/50 text-[10px]"
              >
                <span>View Profile</span>
                <ExternalLink className="w-2.5 h-2.5" />
              </a>
            </div>
          </div>

          <div className="flex gap-6 justify-center sm:justify-start font-semibold text-xs select-all">
            <span><strong className="font-bold">6</strong> posts</span>
            <span><strong className="font-bold">480</strong> followers</span>
            <span><strong className="font-bold">310</strong> following</span>
          </div>

          <div>
            <h4 className="font-bold text-xs">Shaurya Tiwari</h4>
            <p className="text-[10px] opacity-75 mt-0.5 leading-relaxed">
              Google Campus Ambassador • AWS Builder Lead • Gamer & Developer. Welcome to my OS workspace portfolio.
            </p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex justify-center border-b border-neutral-150 dark:border-neutral-850 bg-neutral-50/50 dark:bg-neutral-950/20 shrink-0">
        <div className="flex gap-8">
          <button
            onClick={() => setActiveTab("posts")}
            className={`py-3 px-3 flex items-center gap-1.5 font-bold cursor-pointer border-b ${
              activeTab === "posts"
                ? "border-neutral-800 dark:border-white text-neutral-900 dark:text-white"
                : "border-transparent opacity-50"
            }`}
          >
            <GridIcon className="w-3.5 h-3.5" />
            <span>POSTS</span>
          </button>
          <button
            onClick={() => setActiveTab("reels")}
            className={`py-3 px-3 flex items-center gap-1.5 font-bold cursor-pointer border-b ${
              activeTab === "reels"
                ? "border-neutral-800 dark:border-white text-neutral-900 dark:text-white"
                : "border-transparent opacity-50"
            }`}
          >
            <Film className="w-3.5 h-3.5" />
            <span>REELS</span>
          </button>
        </div>
      </div>

      {/* Grid Content */}
      <div className="flex-1 p-6">
        {activeTab === "posts" ? (
          /* Post photo box grids */
          <div className="grid grid-cols-3 gap-2 sm:gap-4">
            {posts.map((post) => (
              <div
                key={post.id}
                onMouseEnter={() => setHoveredPost(post.id)}
                onMouseLeave={() => setHoveredPost(null)}
                className="aspect-square bg-neutral-200 dark:bg-neutral-800 rounded-lg overflow-hidden relative cursor-pointer border border-neutral-200/20 dark:border-neutral-800/20 group"
              >
                <Image
                  src={post.url}
                  alt={post.caption}
                  fill
                  unoptimized
                  className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-300"
                />
                
                {/* Hover status overlays */}
                {hoveredPost === post.id && (
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center gap-4 text-white text-xs font-bold transition-opacity">
                    <span className="flex items-center gap-1">
                      <Heart className="w-4 h-4 fill-current" /> {post.likes}
                    </span>
                    <span className="flex items-center gap-1">
                      <MessageCircle className="w-4 h-4 fill-current" /> {post.comments}
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          /* Reels preview pane */
          <div className="h-40 flex flex-col items-center justify-center text-center gap-2 select-none">
            <Film className="w-8 h-8 text-neutral-400" />
            <span className="font-bold opacity-60">Reels archives are currently empty</span>
            <span className="text-[10px] opacity-40">Updates are deployed on connected profiles.</span>
          </div>
        )}
      </div>

    </div>
  );
};
export default InstagramApp;
