"use client";

import { findGroupIndex } from "@/lib/surahs";
import { cn } from "@/lib/utils";
import { useReaderStore } from "@/store/reader-store";
import { useAudioStore } from "@/store/audio-store";
import { useManzilVerses } from "@/hooks/useManzilVerses";
import { useSurahNavigation } from "@/hooks/useSurahNavigation";
import { useSurahSwipe } from "@/hooks/useSurahSwipe";
import { useResumePosition } from "@/hooks/useResumePosition";
import { useScrollToCurrentAyah } from "@/hooks/useScrollToCurrentAyah";
import { useKeyboardNavigation } from "@/hooks/useKeyboardNavigation";
import { ReaderHeader } from "./reader/ReaderHeader";
import { SurahRail } from "./reader/SurahRail";
import { SurahGroupCard } from "./reader/SurahGroupCard";
import { NextSurahButton } from "./reader/NextSurahButton";
import { PlayerBar } from "./reader/PlayerBar";
import { ResumeCard } from "./reader/ResumeCard";
import { ReaderMessage, ReaderSkeleton } from "./reader/ReaderStates";
import Footer from "./Footer";

/** The Manzil reader: composes data, navigation and playback into one page. */
export function Main() {
  const verses = useReaderStore((s) => s.verses);
  const currentIndex = useReaderStore((s) => s.currentIndex);
  const goTo = useReaderStore((s) => s.goTo);
  const next = useReaderStore((s) => s.next);
  const previous = useReaderStore((s) => s.previous);
  // Select only the flags Main needs, so playback ticks don't re-render it.
  const isPlaying = useAudioStore((s) => s.audioState.isPlaying);
  const isFinished = useAudioStore((s) => s.audioState.isFinished);

  const { isLoading, error, refetch } = useManzilVerses();
  const {
    groups,
    groupIndex,
    group,
    nextGroup,
    canNext,
    canPrevious,
    goToGroup,
  } = useSurahNavigation(verses, currentIndex, goTo);

  const { savedIndex, dismiss } = useResumePosition(
    currentIndex,
    verses.length,
    isFinished,
  );

  const swipeRef = useSurahSwipe<HTMLDivElement>({
    enabled: !isLoading && !error && Boolean(group),
    canNext,
    canPrevious,
    onNext: () => goToGroup(groupIndex + 1),
    onPrevious: () => goToGroup(groupIndex - 1),
  });

  useScrollToCurrentAyah(currentIndex, groupIndex, group?.chapter);
  useKeyboardNavigation(next, previous);

  if (isLoading) return <ReaderSkeleton />;

  if (error) {
    return (
      <ReaderMessage
        title="Ayat tidak dapat dimuatkan"
        action={{ label: "Cuba lagi", onClick: () => refetch() }}
      >
        Semak sambungan internet anda, kemudian cuba lagi.
      </ReaderMessage>
    );
  }

  if (verses.length === 0 || !group) {
    return (
      <ReaderMessage
        title="Tiada ayat ditemui"
        action={{ label: "Muat semula", onClick: () => refetch() }}
      >
        Senarai ayat Manzil kosong buat masa ini. Sila muat semula halaman.
      </ReaderMessage>
    );
  }

  const currentVerse = verses[currentIndex];
  const savedGroup =
    savedIndex !== null ? groups[findGroupIndex(groups, savedIndex)] : null;
  const showResume =
    savedIndex !== null && savedGroup && currentIndex === 0 && !isPlaying;

  return (
    <div
      className="min-h-[100dvh] bg-ground"
      style={{ ["--surah" as string]: group.color }}
    >
      <ReaderHeader
        currentIndex={currentIndex}
        totalVerses={verses.length}
        groups={groups}
        currentGroup={groupIndex}
        onSelectGroup={goToGroup}
      />

      <div className="mx-auto max-w-[1032px] px-3 sm:px-6 lg:grid lg:grid-cols-[264px_minmax(0,680px)] lg:justify-between">
        <aside className="hidden lg:block">
          <div className="sticky top-[calc(var(--header-h)+1.5rem)] pt-6">
            <SurahRail
              groups={groups}
              currentGroup={groupIndex}
              onSelect={goToGroup}
            />
          </div>
        </aside>

        <main className="min-w-0">
          <h1 className="sr-only">
            Himpunan ayat suci Al-Quran sebagai penawar dan pelindung dari
            segala kejahatan.
          </h1>

          {showResume && savedGroup && (
            <div className="mb-3 mt-4 sm:mt-6">
              <ResumeCard
                surahName={savedGroup.name}
                ayahNumber={verses[savedIndex].verse.verse_number}
                surahColor={savedGroup.color}
                onResume={() => {
                  goTo(savedIndex);
                  dismiss();
                }}
                onDismiss={dismiss}
              />
            </div>
          )}

          <div
            ref={swipeRef}
            className={cn(
              "touch-pan-y will-change-transform",
              !showResume && "mt-4 sm:mt-6",
            )}
          >
            <SurahGroupCard
              key={group.chapter}
              group={group}
              groupNumber={groupIndex + 1}
              totalGroups={groups.length}
              currentIndex={currentIndex}
              isPlaying={isPlaying}
              onSelectAyah={goTo}
            />
          </div>

          {nextGroup && (
            <NextSurahButton
              surahName={nextGroup.name}
              onClick={() => goToGroup(groupIndex + 1)}
            />
          )}

          <Footer />
        </main>
      </div>

      {currentVerse && (
        <PlayerBar
          verse={currentVerse}
          currentIndex={currentIndex}
          totalVerses={verses.length}
          surahColor={group.color}
        />
      )}
    </div>
  );
}
