"use client";

import { useCallback, useEffect, useMemo, useRef } from "react";
import { useQuery } from "@tanstack/react-query";
import { useVerseStore } from "@/store/verse-store";
import { getVersesQueryOptions } from "@/query/getVersesQueryOptions";
import { findGroupIndex, groupBySurah } from "@/lib/surahs";
import { useSurahSwipe } from "@/hooks/useSurahSwipe";
import { useResumePosition } from "@/hooks/useResumePosition";
import { SurahBands } from "./reader/SurahBands";
import { SurahRail } from "./reader/SurahRail";
import { SurahGroupCard } from "./reader/SurahGroupCard";
import { PlayerBar } from "./reader/PlayerBar";
import { ResumeCard } from "./reader/ResumeCard";
import { ReaderMessage, ReaderSkeleton } from "./reader/ReaderStates";
import Footer from "./Footer";
import { ArrowRight } from "lucide-react";

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function Main() {
  const {
    currentIndex,
    verses,
    setVerses,
    setCurrentIndex,
    nextVerse,
    previousVerse,
    audioState,
  } = useVerseStore();

  const {
    data: versesData,
    isLoading,
    error,
    refetch,
  } = useQuery(getVersesQueryOptions());

  useEffect(() => {
    if (versesData) setVerses(versesData);
  }, [versesData, setVerses]);

  const groups = useMemo(() => groupBySurah(verses), [verses]);
  const groupIndex = findGroupIndex(groups, currentIndex);
  const group = groups[groupIndex];

  const { savedIndex, dismiss } = useResumePosition(
    currentIndex,
    verses.length,
    audioState.isFinished,
  );

  const goToGroup = useCallback(
    (i: number) => {
      const target = groups[i];
      if (target) setCurrentIndex(target.start);
    },
    [groups, setCurrentIndex],
  );

  const swipeRef = useSurahSwipe<HTMLDivElement>({
    enabled: !isLoading && !error && Boolean(group),
    canNext: groupIndex < groups.length - 1,
    canPrevious: groupIndex > 0,
    onNext: () => goToGroup(groupIndex + 1),
    onPrevious: () => goToGroup(groupIndex - 1),
  });

  // Keep the current ayah in view. A new surah scrolls to its opener.
  const previousGroup = useRef(groupIndex);
  const hasMounted = useRef(false);
  useEffect(() => {
    if (!group) return;
    if (!hasMounted.current) {
      hasMounted.current = true;
      previousGroup.current = groupIndex;
      return;
    }
    const behavior: ScrollBehavior = prefersReducedMotion() ? "auto" : "smooth";
    const changedGroup = previousGroup.current !== groupIndex;
    previousGroup.current = groupIndex;

    requestAnimationFrame(() => {
      const target = changedGroup
        ? document.getElementById(`surah-${group.chapter}-opener`)
        : document.getElementById(`ayah-${currentIndex}`);
      if (!target) return;

      if (changedGroup) {
        target.scrollIntoView({ behavior, block: "start" });
        return;
      }
      const rect = target.getBoundingClientRect();
      const headerBottom = 120;
      const playerTop = window.innerHeight - 110;
      const outOfView = rect.top < headerBottom || rect.top > playerTop - 80;
      if (outOfView) target.scrollIntoView({ behavior, block: "start" });
    });
  }, [currentIndex, groupIndex, group]);

  // Arrow keys step through ayat
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (e.key === "ArrowRight") {
        e.preventDefault();
        nextVerse();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        previousVerse();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [nextVerse, previousVerse]);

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
    savedIndex !== null &&
    savedGroup &&
    currentIndex === 0 &&
    !audioState.isPlaying;

  return (
    <div
      className="min-h-[100dvh] bg-ground"
      style={{ ["--surah" as string]: group.color }}
    >
      <header className="reader-material sticky top-0 z-30">
        <div className="mx-auto max-w-[1032px] px-4 sm:px-6">
          <div className="flex h-[var(--header-h)] items-center justify-between gap-4">
            <p className="flex items-baseline gap-2.5">
              <span
                lang="ar"
                dir="rtl"
                className="font-quran text-[26px] leading-none text-ink"
              >
                منزل
              </span>
              <span className="text-[17px] font-extrabold tracking-[-0.01em] text-ink">
                Manzil
              </span>
            </p>
            <p className="text-[14px] font-medium tabular-nums text-ink-muted">
              Ayat {currentIndex + 1} / {verses.length}
            </p>
          </div>
          <SurahBands
            groups={groups}
            currentGroup={groupIndex}
            onSelect={goToGroup}
            className="pb-2 lg:hidden"
          />
        </div>
      </header>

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
                  setCurrentIndex(savedIndex);
                  dismiss();
                }}
                onDismiss={dismiss}
              />
            </div>
          )}

          <div
            ref={swipeRef}
            className={
              "touch-pan-y will-change-transform " +
              (showResume ? "" : "mt-4 sm:mt-6")
            }
          >
            <SurahGroupCard
              key={group.chapter}
              group={group}
              groupNumber={groupIndex + 1}
              totalGroups={groups.length}
              currentIndex={currentIndex}
              isPlaying={audioState.isPlaying}
              onSelectAyah={setCurrentIndex}
            />
          </div>

          {groupIndex < groups.length - 1 && (
            <button
              type="button"
              onClick={() => goToGroup(groupIndex + 1)}
              className="press mt-3 flex w-full items-center justify-between rounded-[22px] bg-surface px-5 py-4 text-left shadow-card sm:px-7"
            >
              <span className="text-[17px] font-bold text-ink">
                Seterusnya: {groups[groupIndex + 1].name}
              </span>
              <span
                aria-hidden
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-surah text-white"
              >
                <ArrowRight className="h-5 w-5" strokeWidth={2.25} />
              </span>
            </button>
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
