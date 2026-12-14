import axios, { type AxiosInstance } from "axios";
import type { Verse } from "@/lib/types";
import type { VerseRef } from "@/lib/manzil";
import { QURAN_COM_CONFIG } from "./config";

/**
 * Where ayat come from. The app depends on this contract, not on a particular
 * API, so the source can be swapped or faked without touching callers.
 */
export interface VerseSource {
  /** Resolves the ayah, or rejects. Never resolves with substitute content. */
  getVerse(ref: VerseRef): Promise<Verse>;
}

export function createQuranComSource(
  http: AxiosInstance = axios.create({ baseURL: QURAN_COM_CONFIG.baseURL }),
): VerseSource {
  return {
    async getVerse({ chapter, verse }) {
      const response = await http.get(`/verses/by_key/${chapter}:${verse}`, {
        params: {
          translations: String(QURAN_COM_CONFIG.translationId),
          fields: "text_uthmani,text_simple,translations",
          audio: String(QURAN_COM_CONFIG.recitationId),
        },
      });

      const data = response.data?.verse as Verse | undefined;
      if (!data) throw new Error(`Ayah ${chapter}:${verse} not found`);
      return data;
    },
  };
}

export const quranComSource = createQuranComSource();
