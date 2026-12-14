"use client";

import { useEffect } from "react";
import {
  Pause,
  Play,
  RotateCcw,
  RefreshCw,
  SkipBack,
  SkipForward,
  LoaderCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { VerseData } from "@/lib/types";
import { useVerseStore } from "@/store/verse-store";
import { useAudioPlayer } from "@/hooks/useAudioPlayer";
import { formatTime } from "@/utils/textFormatting";

interface PlayerBarProps {
  verse: VerseData;
  currentIndex: number;
  totalVerses: number;
  surahColor: string;
}

/** Floating recital controls at thumb height. Owns the single <audio>. */
export function PlayerBar({
  verse,
  currentIndex,
  totalVerses,
  surahColor,
}: PlayerBarProps) {
  const {
    nextVerse,
    previousVerse,
    toggleAudio,
    setCurrentIndex,
    setAudioState,
    playAudio,
  } = useVerseStore();
  const { audioRef, audioState, progress } = useAudioPlayer({
    verse,
    currentIndex,
    totalVerses,
  });

  const { isPlaying, isLoading, hasError, isFinished, currentTime, duration } =
    audioState;
  const isFirst = currentIndex === 0;
  const isLast = currentIndex === totalVerses - 1;
  const title = `${verse.chapterName}, ayat ${verse.verse.verse_number}`;

  let status: string;
  if (hasError) status = "Audio gagal dimuatkan. Cuba lagi.";
  else if (isFinished) status = "Bacaan Manzil selesai.";
  else if (isLoading && isPlaying) status = "Memuatkan audio…";
  else if (isPlaying)
    status = `${formatTime(currentTime)} / ${formatTime(duration)}`;
  else if (currentTime > 0)
    status = `Dijeda, ${formatTime(currentTime)} / ${formatTime(duration)}`;
  else status = `Ayat ${currentIndex + 1} daripada ${totalVerses}`;

  // Lock-screen and headset controls for phones
  useEffect(() => {
    if (typeof navigator === "undefined" || !("mediaSession" in navigator))
      return;
    const session = navigator.mediaSession;
    session.metadata = new MediaMetadata({
      title,
      artist: "Mishary Rashid Alafasy",
      album: "Quran Manzil",
      artwork: [
        {
          src: "/android-chrome-512x512.png",
          sizes: "512x512",
          type: "image/png",
        },
      ],
    });
    session.setActionHandler("play", () => toggleAudio());
    session.setActionHandler("pause", () => toggleAudio());
    session.setActionHandler("nexttrack", isLast ? null : () => nextVerse());
    session.setActionHandler(
      "previoustrack",
      isFirst ? null : () => previousVerse(),
    );
  }, [title, isFirst, isLast, toggleAudio, nextVerse, previousVerse]);

  const onMain = () => {
    if (hasError) {
      setAudioState({ hasError: false, isLoading: true });
      audioRef.current?.load();
      playAudio();
      return;
    }
    if (isFinished) {
      setCurrentIndex(0);
      return;
    }
    toggleAudio();
  };

  const mainLabel = hasError
    ? "Cuba lagi"
    : isFinished
      ? "Ulang dari awal"
      : isPlaying
        ? "Jeda bacaan"
        : "Mainkan bacaan";

  return (
    <div
      className="pointer-events-none fixed inset-x-0 bottom-0 z-40 px-3 pb-[max(0.875rem,env(safe-area-inset-bottom))] sm:px-6"
      style={{ ["--surah" as string]: surahColor }}
    >
      <div className="mx-auto max-w-[1032px] lg:grid lg:grid-cols-[264px_minmax(0,680px)] lg:justify-between">
        <div
          role="region"
          aria-label="Kawalan bacaan"
          className="pointer-events-auto mx-auto flex w-full max-w-[560px] items-center gap-1.5 rounded-[28px] bg-player p-2 text-player-ink shadow-player lg:col-start-2"
        >
          <button
            type="button"
            onClick={previousVerse}
            disabled={isFirst}
            aria-label="Ayat sebelumnya"
            className="press flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-player-ink hover:bg-white/10 disabled:opacity-30"
          >
            <SkipBack className="h-5 w-5" strokeWidth={2} />
          </button>

          <button
            type="button"
            onClick={onMain}
            aria-label={mainLabel}
            className={cn(
              "press flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full bg-surah text-white",
              "hover:brightness-110",
            )}
          >
            {hasError ? (
              <RefreshCw className="h-5 w-5" strokeWidth={2.25} />
            ) : isFinished ? (
              <RotateCcw className="h-5 w-5" strokeWidth={2.25} />
            ) : isLoading && isPlaying ? (
              <LoaderCircle
                className="h-6 w-6 animate-spin motion-reduce:animate-none"
                strokeWidth={2.25}
              />
            ) : isPlaying ? (
              <Pause className="h-6 w-6" fill="currentColor" strokeWidth={0} />
            ) : (
              <Play
                className="ml-0.5 h-6 w-6"
                fill="currentColor"
                strokeWidth={0}
              />
            )}
          </button>

          <div className="min-w-0 flex-1 px-2">
            <p className="truncate text-[15px] font-bold leading-tight">
              {title}
            </p>
            <p
              aria-live="polite"
              className={cn(
                "mt-0.5 truncate text-[13px] tabular-nums",
                hasError ? "text-player-error" : "text-player-muted",
              )}
            >
              {status}
            </p>
            <div
              aria-hidden
              className="mt-2 h-[3px] overflow-hidden rounded-full bg-player-line"
            >
              <div
                className="h-full origin-left rounded-full bg-surah transition-transform duration-200 ease-linear motion-reduce:transition-none"
                style={{ transform: `scaleX(${progress})` }}
              />
            </div>
          </div>

          <button
            type="button"
            onClick={nextVerse}
            disabled={isLast}
            aria-label="Ayat seterusnya"
            className="press flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-player-ink hover:bg-white/10 disabled:opacity-30"
          >
            <SkipForward className="h-5 w-5" strokeWidth={2} />
          </button>
        </div>
      </div>

      <audio
        ref={audioRef}
        src={verse.audioUrl}
        preload="metadata"
        key={verse.audioUrl}
      />
    </div>
  );
}
