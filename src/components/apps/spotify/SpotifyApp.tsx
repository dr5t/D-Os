"use client";

import React, { useState, useEffect, useRef } from "react";
import { 
  Play, Pause, SkipForward, SkipBack, Shuffle, Repeat, Volume2, VolumeX,
  Search, Home, Library, ListMusic, Heart, PlusSquare, Clock
} from "lucide-react";
import Image from "next/image";

interface Song {
  id: string;
  title: string;
  artist: string;
  album: string;
  duration: string;
  url: string;
  cover: string;
}

const PLAYLIST_SONGS: Song[] = [
  {
    id: "1",
    title: "Lost in the City",
    artist: "SoundHelix Vibe",
    album: "Urban Dreams",
    duration: "6:12",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    cover: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=150&auto=format&fit=crop&q=80"
  },
  {
    id: "2",
    title: "Coding Vibe",
    artist: "Synth Waves",
    album: "Hackathon Beats",
    duration: "7:05",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    cover: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=150&auto=format&fit=crop&q=80"
  },
  {
    id: "3",
    title: "Summer Horizon",
    artist: "Acoustic Sun",
    album: "Sunset Waves",
    duration: "5:02",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
    cover: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=150&auto=format&fit=crop&q=80"
  },
  {
    id: "4",
    title: "Neon Nights",
    artist: "Retrowave Lab",
    album: "Retro Escape",
    duration: "5:18",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3",
    cover: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=150&auto=format&fit=crop&q=80"
  },
  {
    id: "5",
    title: "Retro Sunset",
    artist: "Chill Out Collective",
    album: "Lofi Cafe",
    duration: "8:42",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3",
    cover: "https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?w=150&auto=format&fit=crop&q=80"
  }
];

export const SpotifyApp: React.FC = () => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(372); // Default to Song 1 duration in seconds
  const [volume, setVolume] = useState(80);
  const [isMuted, setIsMuted] = useState(false);
  const [isShuffle, setIsShuffle] = useState(false);
  const [isRepeat, setIsRepeat] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const currentSong = PLAYLIST_SONGS[currentIdx];

  // Declare handlers first (before useEffect) so they are in scope
  const handlePlayPause = () => {
    setIsPlaying((prev) => !prev);
  };

  const handleNext = () => {
    if (isShuffle) {
      const randomIdx = Math.floor(Math.random() * PLAYLIST_SONGS.length);
      setCurrentIdx(randomIdx);
    } else {
      setCurrentIdx((prev) => (prev + 1) % PLAYLIST_SONGS.length);
    }
    setIsPlaying(true);
  };

  const handlePrev = () => {
    setCurrentIdx((prev) => (prev - 1 + PLAYLIST_SONGS.length) % PLAYLIST_SONGS.length);
    setIsPlaying(true);
  };

  const handleSongSelect = (idx: number) => {
    if (currentIdx === idx) {
      setIsPlaying((prev) => !prev);
    } else {
      setCurrentIdx(idx);
      setIsPlaying(true);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const time = Number(e.target.value);
    setCurrentTime(time);
    if (audioRef.current) {
      audioRef.current.currentTime = time;
    }
  };

  // Initialize and handle Audio instance
  useEffect(() => {
    const audio = new Audio(currentSong.url);
    audioRef.current = audio;
    audio.volume = isMuted ? 0 : volume / 100;

    const onTimeUpdate = () => {
      setCurrentTime(audio.currentTime);
    };

    const onLoadedMetadata = () => {
      setDuration(audio.duration || 300);
    };

    const onEnded = () => {
      if (isRepeat) {
        audio.currentTime = 0;
        audio.play().catch(() => setIsPlaying(false));
      } else {
        handleNext();
      }
    };

    audio.addEventListener("timeupdate", onTimeUpdate);
    audio.addEventListener("loadedmetadata", onLoadedMetadata);
    audio.addEventListener("ended", onEnded);

    if (isPlaying) {
      audio.play().catch(() => setIsPlaying(false));
    }

    return () => {
      audio.pause();
      audio.removeEventListener("timeupdate", onTimeUpdate);
      audio.removeEventListener("loadedmetadata", onLoadedMetadata);
      audio.removeEventListener("ended", onEnded);
    };
  }, [currentIdx]); // eslint-disable-line react-hooks/exhaustive-deps

  // Sync play/pause state
  useEffect(() => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.play().catch(() => setIsPlaying(false));
    } else {
      audioRef.current.pause();
    }
  }, [isPlaying]);

  // Sync volume state
  useEffect(() => {
    if (!audioRef.current) return;
    audioRef.current.volume = isMuted ? 0 : volume / 100;
  }, [volume, isMuted]);

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remainingSecs = Math.floor(secs % 60);
    return `${mins}:${remainingSecs < 10 ? "0" : ""}${remainingSecs}`;
  };

  return (
    <div className="w-full h-full flex flex-col bg-[#121212] text-neutral-200 select-none overflow-hidden font-sans">
      {/* Upper Layout */}
      <div className="flex-1 flex overflow-hidden min-h-0">
        
        {/* Spotify Sidebar */}
        <div className="w-56 bg-black flex flex-col p-5 justify-between shrink-0">
          <div className="flex flex-col gap-6">
            {/* Spotify Logo Header */}
            <div className="flex items-center gap-2 text-white font-bold text-lg px-1">
              <ListMusic className="w-7 h-7 text-[#1DB954]" />
              <span>Spotify</span>
            </div>

            {/* Navigation links */}
            <div className="flex flex-col gap-3.5 text-xs font-bold text-neutral-400">
              <button className="flex items-center gap-4 hover:text-white transition duration-200 text-white text-left">
                <Home className="w-5 h-5" />
                <span>Home</span>
              </button>
              <button className="flex items-center gap-4 hover:text-white transition duration-200 text-left">
                <Search className="w-5 h-5" />
                <span>Search</span>
              </button>
              <button className="flex items-center gap-4 hover:text-white transition duration-200 text-left">
                <Library className="w-5 h-5" />
                <span>Your Library</span>
              </button>
            </div>

            {/* Playlist operations */}
            <div className="flex flex-col gap-3.5 pt-4 border-t border-neutral-800 text-xs font-bold text-neutral-400">
              <button className="flex items-center gap-4 hover:text-white transition duration-200 text-left">
                <PlusSquare className="w-5 h-5" />
                <span>Create Playlist</span>
              </button>
              <button className="flex items-center gap-4 hover:text-white transition duration-200 text-left">
                <div className="w-5 h-5 bg-gradient-to-br from-indigo-600 to-sky-300 rounded flex items-center justify-center text-white">
                  <Heart className="w-3 h-3 fill-current" />
                </div>
                <span>Liked Songs</span>
              </button>
            </div>
          </div>

          {/* Simple Library details */}
          <div className="text-[10px] text-neutral-500 font-semibold px-1">
            Cookies • Privacy Policy
          </div>
        </div>

        {/* Spotify Main Content Area */}
        <div className="flex-1 flex flex-col overflow-y-auto bg-gradient-to-b from-[#1db954]/15 to-[#121212] relative min-w-0">
          
          {/* Top header spacing */}
          <div className="h-14 flex items-center justify-between px-8 shrink-0">
            <span className="text-xs font-bold bg-black/45 px-3.5 py-1.5 rounded-full select-none">
              Premium Active
            </span>
          </div>

          {/* Playlist details header */}
          <div className="flex items-end gap-6 px-8 pb-6 shrink-0 mt-2">
            <div className="w-40 h-40 shadow-2xl relative rounded overflow-hidden bg-neutral-800 shrink-0">
              <Image 
                src="https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=300&auto=format&fit=crop&q=80" 
                alt="Playlist Cover" 
                fill
                className="object-cover"
                unoptimized
              />
            </div>
            <div className="flex flex-col text-white">
              <span className="text-[10px] font-bold uppercase tracking-wider">Public Playlist</span>
              <h1 className="text-4xl sm:text-5xl font-black tracking-tight mt-1 mb-2">Shaurya&apos;s Favorites</h1>
              <div className="flex items-center gap-1.5 text-xs text-neutral-300 font-medium">
                <span className="font-bold text-white">Shaurya Tiwari</span>
                <span>•</span>
                <span>{PLAYLIST_SONGS.length} songs</span>
              </div>
            </div>
          </div>

          {/* Play bar section & track list */}
          <div className="bg-black/10 backdrop-blur-sm px-8 pt-6 pb-20 flex-1">
            {/* Action buttons */}
            <div className="flex items-center gap-6 mb-6">
              <button 
                onClick={handlePlayPause}
                className="w-12 h-12 bg-[#1DB954] hover:scale-105 active:scale-95 transition-transform duration-200 rounded-full flex items-center justify-center text-black shadow-lg cursor-pointer"
              >
                {isPlaying ? <Pause className="w-5.5 h-5.5 fill-current" /> : <Play className="w-5.5 h-5.5 fill-current ml-0.5" />}
              </button>
              <Heart className="w-7 h-7 text-[#1DB954] fill-current cursor-pointer hover:scale-105 transition-transform" />
            </div>

            {/* Songs table list */}
            <table className="w-full text-left border-collapse text-xs text-neutral-400">
              <thead>
                <tr className="border-b border-neutral-800 font-semibold uppercase tracking-wider text-[10px] text-neutral-500">
                  <th className="py-2.5 w-10 text-center">#</th>
                  <th className="py-2.5">Title</th>
                  <th className="py-2.5 hidden sm:table-cell">Album</th>
                  <th className="py-2.5 text-center w-20">
                    <Clock className="w-4 h-4 mx-auto" />
                  </th>
                </tr>
              </thead>
              <tbody>
                {PLAYLIST_SONGS.map((song, idx) => {
                  const isActive = currentIdx === idx;
                  return (
                    <tr 
                      key={song.id}
                      onClick={() => handleSongSelect(idx)}
                      className={`group hover:bg-white/10 rounded cursor-pointer transition-colors duration-150 ${
                        isActive ? "text-[#1DB954] bg-white/5" : "text-neutral-300"
                      }`}
                    >
                      <td className="py-3 text-center text-neutral-500 font-medium relative">
                        {isActive && isPlaying ? (
                          <span className="text-[#1DB954]">▶</span>
                        ) : (
                          <>
                            <span className="group-hover:hidden">{idx + 1}</span>
                            <span className="hidden group-hover:inline text-[#1DB954]">▶</span>
                          </>
                        )}
                      </td>
                      <td className="py-3 flex items-center gap-3">
                        <div className="w-9 h-9 relative rounded overflow-hidden bg-neutral-800 shrink-0 shadow">
                          <Image 
                            src={song.cover} 
                            alt={song.title} 
                            fill
                            className="object-cover"
                            unoptimized
                          />
                        </div>
                        <div className="flex flex-col truncate">
                          <span className={`font-bold truncate text-sm ${isActive ? "text-[#1DB954]" : "text-white"}`}>
                            {song.title}
                          </span>
                          <span className="text-neutral-400 truncate text-[11px] font-semibold mt-0.5">
                            {song.artist}
                          </span>
                        </div>
                      </td>
                      <td className="py-3 truncate hidden sm:table-cell font-semibold text-neutral-400">
                        {song.album}
                      </td>
                      <td className="py-3 text-center text-neutral-400 font-semibold">
                        {song.duration}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

        </div>

      </div>

      {/* Bottom Music Player Bar */}
      <div className="h-20 bg-[#181818] border-t border-neutral-800 flex items-center justify-between px-4 z-10 shrink-0">
        
        {/* Track Details */}
        <div className="flex items-center gap-3.5 w-1/4 min-w-[150px]">
          <div className="w-14 h-14 relative rounded overflow-hidden bg-neutral-800 shrink-0 shadow">
            <Image 
              src={currentSong.cover} 
              alt={currentSong.title} 
              fill
              className="object-cover"
              unoptimized
            />
          </div>
          <div className="flex flex-col truncate text-left">
            <span className="font-bold text-white text-sm truncate hover:underline cursor-pointer">
              {currentSong.title}
            </span>
            <span className="text-neutral-400 text-[11px] truncate hover:underline cursor-pointer font-semibold mt-0.5">
              {currentSong.artist}
            </span>
          </div>
        </div>

        {/* Playback Progress Controls */}
        <div className="flex flex-col items-center gap-1.5 w-2/5 max-w-[500px]">
          <div className="flex items-center gap-5 text-neutral-400">
            <button 
              onClick={() => setIsShuffle(!isShuffle)}
              className={`hover:text-white transition duration-200 cursor-pointer ${isShuffle ? "text-[#1DB954]" : ""}`}
              title="Shuffle"
            >
              <Shuffle className="w-4 h-4" />
            </button>
            <button 
              onClick={handlePrev} 
              className="hover:text-white transition duration-200 cursor-pointer"
              title="Previous"
            >
              <SkipBack className="w-4 h-4 fill-current" />
            </button>
            <button 
              onClick={handlePlayPause}
              className="w-8 h-8 bg-white hover:scale-105 active:scale-95 transition-transform duration-150 rounded-full flex items-center justify-center text-black cursor-pointer shadow"
              title="Play/Pause"
            >
              {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
            </button>
            <button 
              onClick={handleNext}
              className="hover:text-white transition duration-200 cursor-pointer"
              title="Next"
            >
              <SkipForward className="w-4 h-4 fill-current" />
            </button>
            <button 
              onClick={() => setIsRepeat(!isRepeat)}
              className={`hover:text-white transition duration-200 cursor-pointer ${isRepeat ? "text-[#1DB954]" : ""}`}
              title="Repeat"
            >
              <Repeat className="w-4 h-4" />
            </button>
          </div>

          <div className="w-full flex items-center gap-2 text-[10px] text-neutral-400">
            <span>{formatTime(currentTime)}</span>
            <input 
              type="range"
              min="0"
              max={duration}
              value={currentTime}
              onChange={handleSeek}
              className="flex-1 h-1 bg-neutral-600 rounded-lg appearance-none cursor-pointer accent-[#1DB954]"
            />
            <span>{formatTime(duration)}</span>
          </div>
        </div>

        {/* Volume controls */}
        <div className="flex items-center gap-3 w-1/4 justify-end min-w-[120px]">
          <button 
            onClick={() => setIsMuted(!isMuted)} 
            className="text-neutral-400 hover:text-white transition duration-200 cursor-pointer"
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
          <input 
            type="range"
            min="0"
            max="100"
            value={volume}
            onChange={(e) => setVolume(Number(e.target.value))}
            className="w-20 h-1 bg-neutral-600 rounded-lg appearance-none cursor-pointer accent-[#1DB954]"
          />
        </div>

      </div>

    </div>
  );
};
