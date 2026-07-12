"use client";

import React from "react";
import { SOCIALS } from "@/data/portfolio-data";
import { Heart, MessageCircle, Repeat2, ExternalLink, Calendar, Award } from "lucide-react";

interface Tweet {
  author: string;
  handle: string;
  content: string;
  time: string;
  likes: number;
  retweets: number;
  comments: number;
  highlightIcon?: React.ComponentType<{ className?: string }>;
}

export const XTwitterApp: React.FC = () => {
  const tweets: Tweet[] = [
    {
      author: "Shaurya Tiwari",
      handle: "@harshu53206",
      content: "Thrilled to share that I have officially onboarded as the Google Gemini Campus Ambassador! Looking forward to driving workshops and promoting generative AI initiatives among developers. 🚀🤖 #GoogleGemini #AI",
      time: "2h ago",
      likes: 45,
      retweets: 12,
      comments: 6,
      highlightIcon: Award
    },
    {
      author: "Shaurya Tiwari",
      handle: "@harshu53206",
      content: "Completed building the new version of VaultX - a password manager using client-side Web Crypto APIs for AES-GCM encryption. Zero-knowledge local-first storage! Code repo is public now. Check it out on GitHub! 🔒💻 #Security #React",
      time: "2d ago",
      likes: 58,
      retweets: 15,
      comments: 8
    },
    {
      author: "Shaurya Tiwari",
      handle: "@harshu53206",
      content: "Had a great time presenting our project pitch deck at the Google Lakecity Hackathon in Udaipur. Building systems under strict time constraints is always an incredible learning experience! 🏆✨ #Hackathon #Developer",
      time: "Jan 12",
      likes: 72,
      retweets: 19,
      comments: 11
    }
  ];

  return (
    <div className="w-full h-full flex flex-col text-neutral-800 dark:text-neutral-200 text-xs select-none bg-white dark:bg-[#0a0a0d] overflow-y-auto">
      
      {/* Twitter Profile Details Card */}
      <div className="border-b border-neutral-200 dark:border-neutral-850 flex flex-col">
        {/* Banner colored block background */}
        <div className="h-20 bg-neutral-200 dark:bg-neutral-800 relative z-0" />
        
        {/* Avatar & actions details */}
        <div className="px-5 pb-4 flex justify-between items-end relative z-10 -mt-8">
          <div className="w-16 h-16 rounded-full bg-white dark:bg-neutral-900 border-4 border-white dark:border-neutral-900 shadow flex items-center justify-center font-bold text-lg text-neutral-800 dark:text-white shrink-0 overflow-hidden select-none">
            <div className="w-full h-full bg-neutral-950 dark:bg-white text-white dark:text-black flex items-center justify-center font-bold">
              ST
            </div>
          </div>
          <a
            href={SOCIALS.twitter}
            target="_blank"
            rel="noreferrer"
            className="py-1.5 px-4 bg-neutral-950 dark:bg-white text-white dark:text-black font-bold rounded-full transition-colors flex items-center gap-1.5 cursor-pointer text-[10px]"
          >
            <span>Follow</span>
            <ExternalLink className="w-2.5 h-2.5" />
          </a>
        </div>

        {/* Text information */}
        <div className="px-5 pb-4">
          <h3 className="text-sm font-bold tracking-tight">Shaurya Tiwari</h3>
          <p className="text-[10px] text-neutral-500 dark:text-neutral-400 font-semibold mt-0.5">@harshu53206</p>
          <p className="text-xs opacity-75 mt-2 leading-relaxed">
            Google Campus Ambassador • AWS Builder Lead • Developer building web systems.
          </p>
          <div className="flex items-center gap-1 text-[10px] text-neutral-500 mt-2 font-semibold select-none">
            <Calendar className="w-3.5 h-3.5 text-neutral-400" />
            <span>Joined August 2024</span>
          </div>
        </div>
      </div>

      {/* Tweet feed list timeline */}
      <div className="flex-1 flex flex-col">
        <div className="p-3 font-bold border-b border-neutral-200 dark:border-neutral-800/40 text-[10px] uppercase text-neutral-400 select-none">
          Recent Timeline Posts
        </div>
        <div className="flex flex-col">
          {tweets.map((tweet, idx) => (
            <div
              key={idx}
              className="p-4 border-b border-neutral-200/40 dark:border-neutral-800/20 flex gap-3 select-text hover:bg-neutral-50 dark:hover:bg-neutral-900/10 transition-colors"
            >
              {/* Avatar circle left */}
              <div className="w-9 h-9 rounded-full bg-neutral-950 dark:bg-white text-white dark:text-black flex items-center justify-center font-bold text-xs shrink-0 select-none">
                {tweet.author[0]}
              </div>

              {/* Tweet content right */}
              <div className="flex-1 flex flex-col gap-1.5 leading-relaxed">
                <div className="flex justify-between items-center select-none">
                  <div className="flex items-center gap-1.5">
                    <span className="font-bold text-xs">{tweet.author}</span>
                    <span className="text-[10px] text-neutral-500">{tweet.handle}</span>
                    <span className="text-[10px] text-neutral-400">• {tweet.time}</span>
                  </div>
                  {tweet.highlightIcon && (
                    <tweet.highlightIcon className="w-3.5 h-3.5 text-indigo-500" />
                  )}
                </div>
                
                <p className="text-xs font-medium opacity-90 leading-relaxed text-neutral-700 dark:text-neutral-300">
                  {tweet.content}
                </p>

                {/* Tweet stats toolbar */}
                <div className="flex gap-6 mt-1.5 text-neutral-500 text-[10px] font-semibold select-none">
                  <span className="flex items-center gap-1 hover:text-blue-500 cursor-pointer">
                    <MessageCircle className="w-3.5 h-3.5" /> {tweet.comments}
                  </span>
                  <span className="flex items-center gap-1 hover:text-green-500 cursor-pointer">
                    <Repeat2 className="w-3.5 h-3.5" /> {tweet.retweets}
                  </span>
                  <span className="flex items-center gap-1 hover:text-pink-500 cursor-pointer">
                    <Heart className="w-3.5 h-3.5" /> {tweet.likes}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
export default XTwitterApp;
