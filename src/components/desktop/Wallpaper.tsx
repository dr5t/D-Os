"use client";

import React, { useEffect } from "react";
import { useWorkspaceStore } from "@/stores/workspace-store";

export const Wallpaper: React.FC = () => {
  const wallpaper = useWorkspaceStore((state) => state.wallpaper);
  const theme = useWorkspaceStore((state) => state.theme);
  const wallpaperSharpness = useWorkspaceStore((state) => state.wallpaperSharpness);
  const [loadedSrc, setLoadedSrc] = React.useState<string | null>(null);
  const [parallax, setParallax] = React.useState({ x: 0, y: 0 });

  const isImageWallpaper = wallpaper === "joker" || wallpaper.startsWith("/");
  const imageSrc = wallpaper === "joker" ? "/wallpaper.png" : wallpaper;
  const loaded = !isImageWallpaper || loadedSrc === imageSrc;

  useEffect(() => {
    if (isImageWallpaper) {
      const img = new window.Image();
      img.onload = () => setLoadedSrc(imageSrc);
      img.src = imageSrc;
      img.onerror = () => {
        console.error(`Failed to load wallpaper image: ${imageSrc}`);
        setLoadedSrc(imageSrc);
      };
    }
  }, [isImageWallpaper, imageSrc]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Calculate offset from center of screen (-1 to 1)
      const x = (e.clientX / window.innerWidth - 0.5) * -15; // Max 15px shift
      const y = (e.clientY / window.innerHeight - 0.5) * -15;
      
      requestAnimationFrame(() => {
        setParallax({ x, y });
      });
    };
    
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Map wallpaper keys to CSS styles
  const getWallpaperStyle = () => {
    switch (wallpaper) {
      case "coding":
        return "bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-zinc-800 via-gray-900 to-black";
      case "gaming":
        return "bg-gradient-to-tr from-red-950 via-purple-950 to-neutral-950";
      case "college":
        return "bg-gradient-to-tr from-sky-900 via-blue-950 to-indigo-950";
      case "minimal":
        return "bg-gradient-to-br from-indigo-950 via-slate-900 to-emerald-950/20";
      case "dynamic":
        // Dynamic wallpaper style based on theme
        return theme === "light"
          ? "bg-gradient-to-br from-orange-200 via-rose-100 to-sky-200"
          : "bg-gradient-to-br from-slate-950 via-purple-950 to-blue-950";
      default:
        return "bg-gradient-to-br from-slate-950 via-purple-950 to-blue-950";
    }
  };

  return (
    <div
      className="fixed inset-[-20px] z-0 pointer-events-none transition-transform duration-200 ease-out"
      style={{
        transform: `translate3d(${parallax.x}px, ${parallax.y}px, 0)`
      }}
    >
      {isImageWallpaper ? (
        <div
          className={`w-full h-full transition-opacity duration-700 ease-out ${loaded ? "opacity-100" : "opacity-0"}`}
          style={{
            "--wallpaper-sharpness": `${wallpaperSharpness}px`,
            backgroundImage: `url('${imageSrc}')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            backgroundColor: "#000000",
            filter: "contrast(1.05) saturate(1.05) blur(var(--wallpaper-sharpness))",
            transform: wallpaperSharpness > 0 ? "scale(1.01)" : "scale(1)"
          } as React.CSSProperties}
        >
        </div>
      ) : (
        <div className={`w-full h-full ${getWallpaperStyle()}`}>
          {/* Mesh gradients for extra premium look */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(139,92,246,0.15),transparent_40%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_60%,rgba(59,130,246,0.15),transparent_40%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_80%,rgba(236,72,153,0.1),transparent_45%)]" />
        </div>
      )}
    </div>
  );
};
