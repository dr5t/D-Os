"use client";

const STARTUP_AUDIO_SRC = "/mac_startup.mp3";
const AUDIO_READY_KEY = "portfolio-startup-audio-ready";

let currentAudio: HTMLAudioElement | null = null;
let cleanupFallbackListeners: (() => void) | null = null;
let pendingInteractionReplay = false;

const waitForMetadata = (audio: HTMLAudioElement) => {
  if (audio.readyState >= 1) return Promise.resolve();

  return new Promise<void>((resolve, reject) => {
    const cleanup = () => {
      window.clearTimeout(timeout);
      audio.removeEventListener("loadedmetadata", handleLoaded);
      audio.removeEventListener("error", handleError);
    };

    const handleLoaded = () => {
      cleanup();
      resolve();
    };

    const handleError = () => {
      cleanup();
      reject(audio.error ?? new Error("Startup audio failed to load"));
    };

    const timeout = window.setTimeout(() => {
      cleanup();
      resolve();
    }, 1800);

    audio.addEventListener("loadedmetadata", handleLoaded, { once: true });
    audio.addEventListener("error", handleError, { once: true });
    audio.load();
  });
};

export const destroyStartupSound = () => {
  if (!currentAudio) return;
  currentAudio.pause();
  currentAudio.removeAttribute("src");
  currentAudio.load();
  currentAudio = null;
};

const removeFallbackListeners = () => {
  cleanupFallbackListeners?.();
  cleanupFallbackListeners = null;
};

const installFallbackListeners = () => {
  if (cleanupFallbackListeners || typeof window === "undefined") return;

  const handleFirstInteraction = () => {
    if (!pendingInteractionReplay) return;
    void playStartupSound();
  };

  window.addEventListener("mousedown", handleFirstInteraction);
  window.addEventListener("touchstart", handleFirstInteraction, { passive: true });
  window.addEventListener("keydown", handleFirstInteraction);

  cleanupFallbackListeners = () => {
    window.removeEventListener("mousedown", handleFirstInteraction);
    window.removeEventListener("touchstart", handleFirstInteraction);
    window.removeEventListener("keydown", handleFirstInteraction);
  };
};

export const playStartupSound = async () => {
  if (typeof window === "undefined") return;

  pendingInteractionReplay = false;
  destroyStartupSound();

  const audio = new Audio(STARTUP_AUDIO_SRC);
  currentAudio = audio;
  audio.preload = "auto";
  audio.loop = false;
  audio.volume = 0.7;

  try {
    await waitForMetadata(audio);
    if (currentAudio !== audio) return;

    audio.currentTime = 0;
    await audio.play();

    window.localStorage.setItem(AUDIO_READY_KEY, "true");
    pendingInteractionReplay = false;
    removeFallbackListeners();
  } catch (error) {
    pendingInteractionReplay = true;
    installFallbackListeners();
    console.info("Startup audio waiting for first user interaction:", error);
  }
};

export const cleanupStartupSound = () => {
  destroyStartupSound();
};
