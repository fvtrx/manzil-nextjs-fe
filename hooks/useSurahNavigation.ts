import { useCallback, useMemo } from "react";
import type { VerseData } from "@/lib/types";
import { findGroupIndex, groupBySurah } from "@/lib/surahs";

/**
 * Surah-level view of the flat ayah list: which surah is current and how to
 * jump between surahs. `goToVerse` is the only way it changes position.
 */
export function useSurahNavigation(
  verses: VerseData[],
  currentIndex: number,
  goToVerse: (index: number) => void,
) {
  const groups = useMemo(() => groupBySurah(verses), [verses]);
  const groupIndex = findGroupIndex(groups, currentIndex);

  const goToGroup = useCallback(
    (i: number) => {
      const target = groups[i];
      if (target) goToVerse(target.start);
    },
    [groups, goToVerse],
  );

  return {
    groups,
    groupIndex,
    group: groups[groupIndex],
    nextGroup: groups[groupIndex + 1],
    canNext: groupIndex < groups.length - 1,
    canPrevious: groupIndex > 0,
    goToGroup,
  };
}
