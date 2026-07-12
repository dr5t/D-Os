import { create } from "zustand";

export interface TerminalLine {
  text: string;
  type: "input" | "output" | "error" | "success" | "neofetch";
}

interface TerminalState {
  lines: TerminalLine[];
  history: string[];
  historyIndex: number;
  currentDir: string;
  
  addLine: (line: TerminalLine) => void;
  addLines: (lines: TerminalLine[]) => void;
  clearLines: () => void;
  
  addHistory: (cmd: string) => void;
  setHistoryIndex: (index: number) => void;
  setCurrentDir: (dir: string) => void;
}

export const useTerminalStore = create<TerminalState>((set) => ({
  lines: [
    { text: "Dr-D Workspace Terminal OS v1.2.0-stable", type: "success" },
    { text: "Type 'help' to see list of available commands, or 'neofetch' for system info.", type: "output" },
    { text: "", type: "output" }
  ],
  history: [],
  historyIndex: -1,
  currentDir: "~",
  
  addLine: (line) => set((state) => ({ lines: [...state.lines, line] })),
  addLines: (newLines) => set((state) => ({ lines: [...state.lines, ...newLines] })),
  clearLines: () => set({ lines: [] }),
  
  addHistory: (cmd) => set((state) => {
    // Avoid double entries
    const updatedHistory = [...state.history];
    if (updatedHistory[updatedHistory.length - 1] !== cmd) {
      updatedHistory.push(cmd);
    }
    return {
      history: updatedHistory,
      historyIndex: updatedHistory.length
    };
  }),
  setHistoryIndex: (historyIndex) => set({ historyIndex }),
  setCurrentDir: (currentDir) => set({ currentDir })
}));
