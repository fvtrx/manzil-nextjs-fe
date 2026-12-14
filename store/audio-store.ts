import { create } from "zustand";
import type { AudioState } from "@/lib/types";
import { useReaderStore } from "./reader-store";

/**
 * The part of a media element the store drives. Depending on this instead of
 * HTMLAudioElement keeps the store testable with a fake.
 */
export type Playable = Pick<HTMLMediaElement, "play" | "pause" | "load">;

interface AudioStore {
  audioState: AudioState;
  element: Playable | null;

  setElement: (element: Playable | null) => void;
  setAudioState: (state: Partial<AudioState>) => void;
  play: () => void;
  pause: () => void;
  toggle: () => void;
  /** Reloads the current ayah's audio after a failure and plays it. */
  retry: () => void;
}

const INITIAL_STATE: AudioState = {
  isPlaying: false,
  isLoading: false,
  currentTime: 0,
  duration: 0,
  hasError: false,
  isFinished: false,
};

const RESET_PLAYBACK: Partial<AudioState> = {
  isPlaying: false,
  currentTime: 0,
  hasError: false,
  isFinished: false,
};

export const useAudioStore = create<AudioStore>((set, get) => ({
  audioState: INITIAL_STATE,
  element: null,

  setElement: (element) => set({ element }),

  setAudioState: (state) =>
    set((prev) => ({ audioState: { ...prev.audioState, ...state } })),

  play: () => {
    const { element, setAudioState } = get();
    if (!element) return;
    setAudioState({ isPlaying: true, hasError: false, isFinished: false });
    // play() rejects when the browser blocks autoplay or the source fails.
    element.play()?.catch(() => setAudioState({ isPlaying: false }));
  },

  pause: () => {
    const { element, setAudioState } = get();
    if (!element) return;
    element.pause();
    setAudioState({ isPlaying: false });
  },

  toggle: () => {
    const { audioState, play, pause } = get();
    if (audioState.isPlaying) pause();
    else play();
  },

  retry: () => {
    const { element, setAudioState, play } = get();
    setAudioState({ hasError: false, isLoading: true });
    element?.load();
    play();
  },
}));

// A new ayah starts from a clean playback state.
useReaderStore.subscribe((state, prev) => {
  if (state.currentIndex !== prev.currentIndex) {
    useAudioStore.getState().setAudioState(RESET_PLAYBACK);
  }
});
