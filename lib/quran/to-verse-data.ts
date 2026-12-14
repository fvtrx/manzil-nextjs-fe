import type { Verse, VerseData } from "@/lib/types";
import { getSurahDetails, type VerseRef } from "@/lib/manzil";
import { QURAN_COM_CONFIG } from "./config";

/** Shapes a raw API ayah into what the reader displays. Pure. */
export function toVerseData(verse: Verse, ref: VerseRef): VerseData {
  const surah = getSurahDetails(ref.chapter);
  return {
    verse,
    translation: verse.translations?.[0]?.text || "Translation not available",
    audioUrl: `${QURAN_COM_CONFIG.audioBaseUrl}${verse.audio?.url}`,
    chapterName: surah.name,
    chapterArabic: surah.arabic,
  };
}
