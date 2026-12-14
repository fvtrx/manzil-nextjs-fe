import { useCallback, useEffect, useRef } from "react";
import { useReaderStore } from "@/store/reader-store";
import { useAudioStore } from "@/store/audio-store";

/** Pause between ayat so the recital breathes, then the next one starts. */
const ADVANCE_DELAY_MS = 500;
const PLAY_DELAY_MS = 300;

/**
 * The recital's continuity rule: when an ayah ends, move to the next one and
 * keep playing; after the last ayah, mark the recital finished.
 *
 * If the reciter navigates by hand during the pause, their choice wins and
 * the pending advance is dropped.
 *
 * @returns the handler to call when an ayah's audio ends.
 */
export function useAutoAdvance() {
  const timers = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current = [];
  }, []);

  useEffect(() => clearTimers, [clearTimers]);

  return useCallback(() => {
    const { currentIndex, verses, next } = useReaderStore.getState();
    const { setAudioState } = useAudioStore.getState();
    const stillAt = (index: number) =>
      useReaderStore.getState().currentIndex === index;

    setAudioState({ isPlaying: false, currentTime: 0 });

    if (currentIndex >= verses.length - 1) {
      setAudioState({ isFinished: true });
      return;
    }

    clearTimers();
    timers.current.push(
      window.setTimeout(() => {
        if (!stillAt(currentIndex)) return;
        next();
        timers.current.push(
          window.setTimeout(() => {
            if (stillAt(currentIndex + 1)) useAudioStore.getState().play();
          }, PLAY_DELAY_MS),
        );
      }, ADVANCE_DELAY_MS),
    );
  }, [clearTimers]);
}
