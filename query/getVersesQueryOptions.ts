import { queryOptions } from "@tanstack/react-query";
import { MANZIL_VERSES } from "@/lib/manzil";
import { quranComSource, type VerseSource } from "@/lib/quran/verse-source";
import { toVerseData } from "@/lib/quran/to-verse-data";

/** Loads every ayah of the Manzil, in recital order, from `source`. */
export const getVersesQueryOptions = (source: VerseSource = quranComSource) =>
  queryOptions({
    queryKey: ["verses", MANZIL_VERSES],
    queryFn: () =>
      Promise.all(
        MANZIL_VERSES.map(async (ref) =>
          toVerseData(await source.getVerse(ref), ref),
        ),
      ),
    staleTime: 1000 * 60 * 60,
  });
