import type { VerseData } from "./types";

/**
 * Each surah of the Manzil is treated as its own "jilid" (volume) with a
 * cover colour. Every colour carries white text at WCAG AA (>= 4.5:1).
 */
export const SURAH_COLORS: Record<number, string> = {
  1: "#A3195B", // Al-Fatihah
  2: "#B04A0C", // Al-Baqarah
  3: "#736400", // Ali Imran
  23: "#2B7046", // Al-Mukminun
  37: "#1F5BA6", // As-Saffat
  59: "#5A3A9C", // Al-Hasyr
  72: "#0D6E75", // Al-Jinn
  112: "#8E2E8A", // Al-Ikhlas
  113: "#B3261E", // Al-Falaq
  114: "#3B4A5E", // An-Nas
};

const FALLBACK_COLOR = "#3B4A5E";

export interface SurahGroup {
  chapter: number;
  name: string;
  arabic: string;
  color: string;
  /** Index of this group's first ayah in the flat verse list. */
  start: number;
  verses: VerseData[];
  /** Human range label, e.g. "Ayat 1-5, 102, 163". */
  rangeLabel: string;
}

function formatRanges(numbers: number[]): string {
  const parts: string[] = [];
  let i = 0;
  while (i < numbers.length) {
    let j = i;
    while (j + 1 < numbers.length && numbers[j + 1] === numbers[j] + 1) j++;
    parts.push(i === j ? `${numbers[i]}` : `${numbers[i]}-${numbers[j]}`);
    i = j + 1;
  }
  return `Ayat ${parts.join(", ")}`;
}

export function groupBySurah(verses: VerseData[]): SurahGroup[] {
  const groups: SurahGroup[] = [];

  verses.forEach((verse, index) => {
    // The API response does not reliably include chapter_id; verse_key does.
    const chapter =
      Number(verse.verse.verse_key?.split(":")[0]) || verse.verse.chapter_id;
    const last = groups[groups.length - 1];

    if (last && last.chapter === chapter) {
      last.verses.push(verse);
      return;
    }

    groups.push({
      chapter,
      name: verse.chapterName,
      arabic: verse.chapterArabic,
      color: SURAH_COLORS[chapter] ?? FALLBACK_COLOR,
      start: index,
      verses: [verse],
      rangeLabel: "",
    });
  });

  groups.forEach((group) => {
    group.rangeLabel = formatRanges(
      group.verses.map((v) => v.verse.verse_number),
    );
  });

  return groups;
}

export function findGroupIndex(groups: SurahGroup[], verseIndex: number) {
  return groups.findIndex(
    (g) => verseIndex >= g.start && verseIndex < g.start + g.verses.length,
  );
}
