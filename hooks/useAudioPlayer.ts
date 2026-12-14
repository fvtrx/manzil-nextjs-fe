import { useEffect, useRef } from "react";
import { useVerseStore } from "@/store/verse-store";
import { VerseData } from "@/lib/types";

interface UseAudioPlayerProps {
  verse: VerseData;
  currentIndex: number;
  totalVerses: number;
}

/**
 * Wires the single <audio> element for the current ayah into the verse store.
 * When an ayah ends, the recital advances and keeps playing (auto-advance).
 */
export function useAudioPlayer({
  verse,
  currentIndex,
  totalVerses,
}: UseAudioPlayerProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const {
    audioState,
    setAudioRef,
    setAudioState,
    toggleAudio,
    nextVerse,
    autoPlay,
  } = useVerseStore();

  // Reset timing when the ayah changes
  useEffect(() => {
    setAudioState({ currentTime: 0, duration: 0, isLoading: false });
  }, [verse.audioUrl, setAudioState]);

  // Register the element for the current ayah
  useEffect(() => {
    if (audioRef.current) {
      setAudioRef(audioRef.current);
      if (audioRef.current.src !== verse.audioUrl) {
        audioRef.current.src = verse.audioUrl;
        audioRef.current.load();
      }
    }
  }, [setAudioRef, verse.audioUrl]);

  // Audio events
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleLoadStart = () => setAudioState({ isLoading: true });
    const handleCanPlay = () => setAudioState({ isLoading: false });
    const handleWaiting = () => setAudioState({ isLoading: true });
    const handlePlaying = () => setAudioState({ isLoading: false });

    const handleLoadedMetadata = () => {
      setAudioState({ duration: audio.duration, isLoading: false });
    };

    const handleTimeUpdate = () => {
      setAudioState({
        currentTime: audio.currentTime,
        duration: audio.duration,
      });
    };

    // Timers are deliberately not cleared on cleanup: nextVerse() re-runs this
    // effect, and the follow-up play must still fire for the new ayah.
    const handleEnded = () => {
      const hasNextVerse = currentIndex < totalVerses - 1;
      setAudioState({ isPlaying: false, currentTime: 0 });

      if (!hasNextVerse) {
        setAudioState({ isFinished: true });
        return;
      }

      setTimeout(() => {
        nextVerse();
        setTimeout(() => {
          if (autoPlay !== false) toggleAudio();
        }, 300);
      }, 500);
    };

    const handleError = (e: Event) => {
      setAudioState({ isLoading: false, isPlaying: false, hasError: true });
      console.error("Audio failed to load:", verse.audioUrl, e);
    };

    audio.addEventListener("loadstart", handleLoadStart);
    audio.addEventListener("canplay", handleCanPlay);
    audio.addEventListener("waiting", handleWaiting);
    audio.addEventListener("playing", handlePlaying);
    audio.addEventListener("loadedmetadata", handleLoadedMetadata);
    audio.addEventListener("timeupdate", handleTimeUpdate);
    audio.addEventListener("ended", handleEnded);
    audio.addEventListener("error", handleError);

    return () => {
      audio.removeEventListener("loadstart", handleLoadStart);
      audio.removeEventListener("canplay", handleCanPlay);
      audio.removeEventListener("waiting", handleWaiting);
      audio.removeEventListener("playing", handlePlaying);
      audio.removeEventListener("loadedmetadata", handleLoadedMetadata);
      audio.removeEventListener("timeupdate", handleTimeUpdate);
      audio.removeEventListener("ended", handleEnded);
      audio.removeEventListener("error", handleError);
    };
  }, [
    setAudioState,
    nextVerse,
    verse.audioUrl,
    toggleAudio,
    currentIndex,
    totalVerses,
    autoPlay,
  ]);

  const progress =
    audioState.duration > 0 && isFinite(audioState.duration)
      ? Math.min(1, audioState.currentTime / audioState.duration)
      : 0;

  return { audioRef, audioState, progress };
}
