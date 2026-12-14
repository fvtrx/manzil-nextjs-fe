import type { VerseData } from "./types";
import { getSurahDetails } from "./manzil";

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
      color: getSurahDetails(chapter).color,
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
