/**
 * The Manzil: the fixed set of ayat this app exists to present.
 *
 * This is the single source of truth for every surah in the recital: which
 * ayat it contributes, its names and its "jilid" (volume) cover colour.
 * Adding or changing a surah means editing this list and nothing else.
 */

export interface ManzilSurah {
  chapter: number;
  /** Malay transliterated name, as shown in the UI. */
  name: string;
  arabic: string;
  /** Volume cover colour. Every colour carries white text at WCAG AA (>= 4.5:1). */
  color: string;
  /** Ayat recited from this surah, in recital order. */
  verses: readonly number[];
}

export const MANZIL_SURAHS: readonly ManzilSurah[] = [
  {
    chapter: 1,
    name: "Al-Fatihah",
    arabic: "الفاتحة",
    color: "#A3195B",
    verses: [1, 2, 3, 4, 5, 6, 7],
  },
  {
    chapter: 2,
    name: "Al-Baqarah",
    arabic: "البقرة",
    color: "#B04A0C",
    verses: [1, 2, 3, 4, 5, 102, 163, 255, 256, 257, 284, 285, 286],
  },
  {
    chapter: 3,
    name: "Al-Imran",
    arabic: "آل عمران",
    color: "#736400",
    verses: [18, 26, 27],
  },
  {
    chapter: 23,
    name: "Al-Mukminun",
    arabic: "المؤمنون",
    color: "#2B7046",
    verses: [115, 116, 117, 118],
  },
  {
    chapter: 37,
    name: "As-Saffat",
    arabic: "الصافات",
    color: "#1F5BA6",
    verses: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
  },
  {
    chapter: 59,
    name: "Al-Hasyr",
    arabic: "الحشر",
    color: "#5A3A9C",
    verses: [21, 22, 23, 24],
  },
  {
    chapter: 72,
    name: "Al-Jinn",
    arabic: "الجن",
    color: "#0D6E75",
    verses: [1, 2, 3, 4],
  },
  {
    chapter: 112,
    name: "Al-Ikhlas",
    arabic: "الإخلاص",
    color: "#8E2E8A",
    verses: [1, 2, 3, 4],
  },
  {
    chapter: 113,
    name: "Al-Falaq",
    arabic: "الفلق",
    color: "#B3261E",
    verses: [1, 2, 3, 4, 5],
  },
  {
    chapter: 114,
    name: "An-Nas",
    arabic: "الناس",
    color: "#3B4A5E",
    verses: [1, 2, 3, 4, 5, 6],
  },
];

/** Identifies one ayah of the recital. */
export interface VerseRef {
  chapter: number;
  verse: number;
}

/** Every ayah of the Manzil, flattened in recital order. */
export const MANZIL_VERSES: readonly VerseRef[] = MANZIL_SURAHS.flatMap(
  (surah) => surah.verses.map((verse) => ({ chapter: surah.chapter, verse })),
);

const FALLBACK_COLOR = "#3B4A5E";

/** Display details for a chapter, with safe fallbacks outside the Manzil. */
export function getSurahDetails(chapter: number) {
  const surah = MANZIL_SURAHS.find((s) => s.chapter === chapter);
  return {
    name: surah?.name ?? `Surah ${chapter}`,
    arabic: surah?.arabic ?? `السورة ${chapter}`,
    color: surah?.color ?? FALLBACK_COLOR,
  };
}
