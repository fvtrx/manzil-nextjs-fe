import { create } from "zustand";
import { VerseData, AudioState } from "@/lib/types";

interface VerseStore {
  currentIndex: number;
  verses: VerseData[];
  audioState: AudioState;
  audioRef: HTMLAudioElement | null;
  autoPlay?: boolean;

  // Actions
  setCurrentIndex: (index: number) => void;
  setVerses: (verses: VerseData[]) => void;
  nextVerse: () => void;
  previousVerse: () => void;
  setAudioRef: (ref: HTMLAudioElement | null) => void;
  setAudioState: (state: Partial<AudioState>) => void;
  setAutoPlay: (autoPlay: boolean) => void;
  playAudio: () => void;
  pauseAudio: () => void;
  toggleAudio: () => void;
}

const RESET_PLAYBACK: Partial<AudioState> = {
  isPlaying: false,
  currentTime: 0,
  hasError: false,
  isFinished: false,
};

export const useVerseStore = create<VerseStore>((set, get) => ({
  currentIndex: 0,
  verses: [],
  audioState: {
    isPlaying: false,
    isLoading: false,
    currentTime: 0,
    duration: 0,
    hasError: false,
    isFinished: false,
  },
  audioRef: null,
  autoPlay: true,

  setCurrentIndex: (index) => {
    const { currentIndex, verses } = get();
    if (index === currentIndex || index < 0 || index >= verses.length) return;
    set((prev) => ({
      currentIndex: index,
      audioState: { ...prev.audioState, ...RESET_PLAYBACK },
    }));
  },

  setVerses: (verses) => set({ verses }),

  nextVerse: () => {
    const { currentIndex, verses } = get();
    if (currentIndex < verses.length - 1) {
      set((prev) => ({
        currentIndex: currentIndex + 1,
        audioState: { ...prev.audioState, ...RESET_PLAYBACK },
      }));
    }
  },

  setAutoPlay: (autoPlay) => set({ autoPlay }),

  previousVerse: () => {
    const { currentIndex } = get();
    if (currentIndex > 0) {
      set((prev) => ({
        currentIndex: currentIndex - 1,
        audioState: { ...prev.audioState, ...RESET_PLAYBACK },
      }));
    }
  },

  setAudioRef: (ref) => set({ audioRef: ref }),

  setAudioState: (state) =>
    set((prev) => ({
      audioState: { ...prev.audioState, ...state },
    })),

  playAudio: () => {
    const { audioRef } = get();
    if (!audioRef) return;
    set((prev) => ({
      audioState: {
        ...prev.audioState,
        isPlaying: true,
        hasError: false,
        isFinished: false,
      },
    }));
    // play() rejects when the browser blocks autoplay or the source fails.
    audioRef.play()?.catch(() => {
      set((prev) => ({
        audioState: { ...prev.audioState, isPlaying: false },
      }));
    });
  },

  pauseAudio: () => {
    const { audioRef } = get();
    if (audioRef) {
      audioRef.pause();
      set((prev) => ({
        audioState: { ...prev.audioState, isPlaying: false },
      }));
    }
  },

  toggleAudio: () => {
    const { audioState } = get();
    if (audioState.isPlaying) {
      get().pauseAudio();
    } else {
      get().playAudio();
    }
  },
}));
