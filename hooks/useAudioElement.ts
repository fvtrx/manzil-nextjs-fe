import { useEffect, useRef } from "react";
import { useAudioStore } from "@/store/audio-store";

/**
 * Registers the <audio> element for the current ayah with the audio store and
 * mirrors its media events into playback state. What happens when an ayah
 * ends is the caller's decision, passed as `onEnded`.
 */
export function useAudioElement(audioUrl: string, onEnded: () => void) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const setElement = useAudioStore((s) => s.setElement);
  const setAudioState = useAudioStore((s) => s.setAudioState);

  const onEndedRef = useRef(onEnded);
  onEndedRef.current = onEnded;

  // Reset timing when the ayah changes
  useEffect(() => {
    setAudioState({ currentTime: 0, duration: 0, isLoading: false });
  }, [audioUrl, setAudioState]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    setElement(audio);

    const handlers: Partial<Record<keyof HTMLMediaElementEventMap, () => void>> =
      {
        loadstart: () => setAudioState({ isLoading: true }),
        canplay: () => setAudioState({ isLoading: false }),
        waiting: () => setAudioState({ isLoading: true }),
        playing: () => setAudioState({ isLoading: false }),
        loadedmetadata: () =>
          setAudioState({ duration: audio.duration, isLoading: false }),
        timeupdate: () =>
          setAudioState({
            currentTime: audio.currentTime,
            duration: audio.duration,
          }),
        ended: () => onEndedRef.current(),
        error: () => {
          setAudioState({ isLoading: false, isPlaying: false, hasError: true });
          console.error("Audio failed to load:", audioUrl);
        },
      };

    const entries = Object.entries(handlers) as [string, () => void][];
    entries.forEach(([event, handler]) =>
      audio.addEventListener(event, handler),
    );
    return () => {
      entries.forEach(([event, handler]) =>
        audio.removeEventListener(event, handler),
      );
      setElement(null);
    };
  }, [audioUrl, setElement, setAudioState]);

  return audioRef;
}
