import { create } from "zustand";
import { FinderSection } from "@/types";

interface FinderState {
  activeSection: FinderSection;
  viewMode: "grid" | "list";
  searchQuery: string;
  history: FinderSection[];
  historyIndex: number;
  
  setActiveSection: (section: FinderSection) => void;
  setViewMode: (mode: "grid" | "list") => void;
  setSearchQuery: (query: string) => void;
  navigateBack: () => void;
  navigateForward: () => void;
}

export const useFinderStore = create<FinderState>((set, get) => ({
  activeSection: "recents",
  viewMode: "grid",
  searchQuery: "",
  history: ["recents"],
  historyIndex: 0,
  
  setActiveSection: (section) => {
    const { history, historyIndex } = get();
    
    // Truncate history if we were in the middle of it
    const newHistory = history.slice(0, historyIndex + 1);
    
    // Don't add consecutive duplicates
    if (newHistory[newHistory.length - 1] !== section) {
      newHistory.push(section);
    }
    
    set({
      activeSection: section,
      searchQuery: "", // clear search on navigation
      history: newHistory,
      historyIndex: newHistory.length - 1
    });
  },
  
  setViewMode: (viewMode) => set({ viewMode }),
  
  setSearchQuery: (searchQuery) => set({ searchQuery }),
  
  navigateBack: () => {
    const { historyIndex, history } = get();
    if (historyIndex > 0) {
      const nextIndex = historyIndex - 1;
      set({
        historyIndex: nextIndex,
        activeSection: history[nextIndex],
        searchQuery: ""
      });
    }
  },
  
  navigateForward: () => {
    const { historyIndex, history } = get();
    if (historyIndex < history.length - 1) {
      const nextIndex = historyIndex + 1;
      set({
        historyIndex: nextIndex,
        activeSection: history[nextIndex],
        searchQuery: ""
      });
    }
  }
}));
