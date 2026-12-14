import { create } from "zustand";
import type { VerseData } from "@/lib/types";

/** Which ayah of the recital is current. Knows nothing about audio. */
interface ReaderStore {
  verses: VerseData[];
  currentIndex: number;

  setVerses: (verses: VerseData[]) => void;
  /** Moves to `index`; out-of-range or unchanged indexes are ignored. */
  goTo: (index: number) => void;
  next: () => void;
  previous: () => void;
}

export const useReaderStore = create<ReaderStore>((set, get) => ({
  verses: [],
  currentIndex: 0,

  setVerses: (verses) => set({ verses }),

  goTo: (index) => {
    const { currentIndex, verses } = get();
    if (index === currentIndex || index < 0 || index >= verses.length) return;
    set({ currentIndex: index });
  },

  next: () => get().goTo(get().currentIndex + 1),
  previous: () => get().goTo(get().currentIndex - 1),
}));
