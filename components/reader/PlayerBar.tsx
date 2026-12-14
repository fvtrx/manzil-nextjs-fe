"use client";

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
import { useReaderStore } from "@/store/reader-store";
import { useAudioStore } from "@/store/audio-store";
import { useAudioElement } from "@/hooks/useAudioElement";
import { useAutoAdvance } from "@/hooks/useAutoAdvance";
import { useMediaSession } from "@/hooks/useMediaSession";
import {
  MAIN_BUTTON_LABEL,
  getPlayerPhase,
  getProgress,
  getStatusText,
  type PlayerPhase,
} from "./player-phase";

interface PlayerBarProps {
  verse: VerseData;
  currentIndex: number;
  totalVerses: number;
  surahColor: string;
}

function MainButtonIcon({ phase }: { phase: PlayerPhase }) {
  switch (phase) {
    case "error":
      return <RefreshCw className="h-5 w-5" strokeWidth={2.25} />;
    case "finished":
      return <RotateCcw className="h-5 w-5" strokeWidth={2.25} />;
    case "loading":
      return (
        <LoaderCircle
          className="h-6 w-6 animate-spin motion-reduce:animate-none"
          strokeWidth={2.25}
        />
      );
    case "playing":
      return <Pause className="h-6 w-6" fill="currentColor" strokeWidth={0} />;
    default:
      return (
        <Play className="ml-0.5 h-6 w-6" fill="currentColor" strokeWidth={0} />
      );
  }
}

/** Floating recital controls at thumb height. Owns the single <audio>. */
export function PlayerBar({
  verse,
  currentIndex,
  totalVerses,
  surahColor,
}: PlayerBarProps) {
  const next = useReaderStore((s) => s.next);
  const previous = useReaderStore((s) => s.previous);
  const goTo = useReaderStore((s) => s.goTo);
  const { audioState, play, pause, toggle, retry } = useAudioStore();

  const onEnded = useAutoAdvance();
  const audioRef = useAudioElement(verse.audioUrl, onEnded);

  const phase = getPlayerPhase(audioState);
  const isFirst = currentIndex === 0;
  const isLast = currentIndex === totalVerses - 1;
  const title = `${verse.chapterName}, ayat ${verse.verse.verse_number}`;
  const status = getStatusText(phase, audioState, {
    index: currentIndex,
    total: totalVerses,
  });
  const progress = getProgress(audioState);

  useMediaSession({
    title,
    onPlay: play,
    onPause: pause,
    onNext: isLast ? undefined : next,
    onPrevious: isFirst ? undefined : previous,
  });

  const onMain = () => {
    if (phase === "error") retry();
    else if (phase === "finished") goTo(0);
    else toggle();
  };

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
            onClick={previous}
            disabled={isFirst}
            aria-label="Ayat sebelumnya"
            className="press flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-player-ink hover:bg-white/10 disabled:opacity-30"
          >
            <SkipBack className="h-5 w-5" strokeWidth={2} />
          </button>

          <button
            type="button"
            onClick={onMain}
            aria-label={MAIN_BUTTON_LABEL[phase]}
            className={cn(
              "press flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full bg-surah text-white",
              "hover:brightness-110",
            )}
          >
            <MainButtonIcon phase={phase} />
          </button>

          <div className="min-w-0 flex-1 px-2">
            <p className="truncate text-[15px] font-bold leading-tight">
              {title}
            </p>
            <p
              aria-live="polite"
              className={cn(
                "mt-0.5 truncate text-[13px] tabular-nums",
                phase === "error" ? "text-player-error" : "text-player-muted",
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
            onClick={next}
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
