/** quran.com API v4 settings. Change the edition or reciter here only. */
export const QURAN_COM_CONFIG = {
  baseURL: process.env.NEXT_PUBLIC_QURAN_BASE_URL,
  /** Malay translation (Abdullah Muhammad Basmeih). */
  translationId: 134,
  /** Mishary Rashid Alafasy. */
  recitationId: 7,
  /** Recitation paths in API responses are relative to this host. */
  audioBaseUrl: "https://verses.quran.com/",
} as const;
