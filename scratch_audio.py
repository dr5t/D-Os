import os

content = """import { useWorkspaceStore } from "@/stores/workspace-store";

class SoundManager {
  private ctx: AudioContext | null = null;

  private init() {
    if (typeof window === "undefined") return false;
    
    if (!this.ctx) {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContextClass) return false;
      this.ctx = new AudioContextClass();
    }
    
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    return true;
  }

  private getVolume(): number {
    const state = useWorkspaceStore.getState();
    if (state.soundVolume === 0) return 0;
    return state.soundVolume / 100;
  }

  public playClick() {
    if (!this.init() || !this.ctx) return;
    const vol = this.getVolume();
    if (vol === 0) return;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    
    osc.type = 'sine';
    const now = this.ctx.currentTime;
    
    osc.frequency.setValueAtTime(800, now);
    osc.frequency.exponentialRampToValueAtTime(300, now + 0.04);
    
    gain.gain.setValueAtTime(vol * 0.15, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
    
    osc.start(now);
    osc.stop(now + 0.05);
  }

  public playBloop() {
    if (!this.init() || !this.ctx) return;
    const vol = this.getVolume();
    if (vol === 0) return;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    
    osc.type = 'sine';
    const now = this.ctx.currentTime;
    
    osc.frequency.setValueAtTime(300, now);
    osc.frequency.exponentialRampToValueAtTime(600, now + 0.08);
    
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(vol * 0.2, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
    
    osc.start(now);
    osc.stop(now + 0.16);
  }

  public playOpen() {
    if (!this.init() || !this.ctx) return;
    const vol = this.getVolume();
    if (vol === 0) return;

    const bufferSize = this.ctx.sampleRate * 0.2; 
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    
    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;
    
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    const now = this.ctx.currentTime;
    
    filter.frequency.setValueAtTime(400, now);
    filter.frequency.exponentialRampToValueAtTime(3000, now + 0.15);
    
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(vol * 0.05, now + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
    
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);
    
    noise.start(now);
  }

  public playClose() {
    if (!this.init() || !this.ctx) return;
    const vol = this.getVolume();
    if (vol === 0) return;

    const bufferSize = this.ctx.sampleRate * 0.15; 
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    
    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;
    
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    const now = this.ctx.currentTime;
    
    filter.frequency.setValueAtTime(3000, now);
    filter.frequency.exponentialRampToValueAtTime(300, now + 0.1);
    
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(vol * 0.05, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
    
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);
    
    noise.start(now);
  }

  public playTrash() {
    if (!this.init() || !this.ctx) return;
    const vol = this.getVolume();
    if (vol === 0) return;

    const bufferSize = this.ctx.sampleRate * 0.4;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    
    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;
    
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 1000;
    filter.Q.value = 0.5;
    
    const now = this.ctx.currentTime;
    
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(vol * 0.1, now);
    
    for (let i = 0; i < 10; i++) {
      gain.gain.linearRampToValueAtTime(vol * (Math.random() * 0.15 + 0.05), now + i * 0.04);
    }
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
    
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);
    
    noise.start(now);
  }

  public playLogin() {
    if (!this.init() || !this.ctx) return;
    const vol = this.getVolume();
    if (vol === 0) return;

    const now = this.ctx.currentTime;
    
    const playTone = (freq: number, delay: number) => {
      const osc = this.ctx!.createOscillator();
      const gain = this.ctx!.createGain();
      
      osc.connect(gain);
      gain.connect(this.ctx!.destination);
      
      osc.type = 'sine';
      osc.frequency.value = freq;
      
      gain.gain.setValueAtTime(0, now + delay);
      gain.gain.linearRampToValueAtTime(vol * 0.15, now + delay + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.001, now + delay + 1.5);
      
      osc.start(now + delay);
      osc.stop(now + delay + 1.6);
    };

    playTone(440, 0); 
    playTone(554.37, 0.1);
    playTone(659.25, 0.2); 
  }
}

export const soundManager = new SoundManager();

export const playSound = (type: "click" | "bloop" | "open" | "close" | "trash" | "login") => {
  try {
    switch (type) {
      case "click":
        soundManager.playClick();
        break;
      case "bloop":
        soundManager.playBloop();
        break;
      case "open":
        soundManager.playOpen();
        break;
      case "close":
        soundManager.playClose();
        break;
      case "trash":
        soundManager.playTrash();
        break;
      case "login":
        soundManager.playLogin();
        break;
    }
  } catch (err) {
    console.warn("Failed to play sound:", err);
  }
};
"""

with open('src/utils/audio.ts', 'w') as f:
    f.write(content)

