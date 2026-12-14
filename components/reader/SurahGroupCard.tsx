import { memo } from "react";
import { AudioLines } from "lucide-react";
import type { SurahGroup } from "@/lib/surahs";
import { cleanTranslationText } from "@/utils/textFormatting";

interface SurahGroupCardProps {
  group: SurahGroup;
  groupNumber: number;
  totalGroups: number;
  currentIndex: number;
  isPlaying: boolean;
  onSelectAyah: (verseIndex: number) => void;
}

/**
 * One surah as one volume: its coloured opener, then every ayah of that surah
 * from the Manzil, in order.
 */
export const SurahGroupCard = memo(function SurahGroupCard({
  group,
  groupNumber,
  totalGroups,
  currentIndex,
  isPlaying,
  onSelectAyah,
}: SurahGroupCardProps) {
  return (
    <section
      aria-labelledby={`surah-${group.chapter}`}
      className="group-enter overflow-hidden rounded-[22px] bg-surface shadow-card"
    >
      <header
        id={`surah-${group.chapter}-opener`}
        className="relative scroll-mt-[calc(var(--header-h)+3.5rem)] bg-surah px-5 pb-5 pt-5 text-white sm:px-7 sm:pt-6"
      >
        <h2
          id={`surah-${group.chapter}`}
          className="pr-28 text-[32px] font-extrabold leading-[1.05] tracking-[-0.03em] [text-wrap:balance] sm:text-[40px]"
        >
          {group.name}
        </h2>
        <p
          lang="ar"
          dir="rtl"
          className="absolute right-5 top-4 font-quran text-[30px] leading-[1.6] sm:right-7 sm:text-[36px]"
        >
          {group.arabic}
        </p>
        <p className="mt-2 text-[14px] font-medium text-white/90">
          {group.rangeLabel} · surah {groupNumber} daripada {totalGroups}
        </p>
      </header>

      <ol>
        {group.verses.map((verse, i) => {
          const index = group.start + i;
          const isCurrent = index === currentIndex;
          const number = verse.verse.verse_number;
          return (
            <li
              key={verse.verse.verse_key ?? index}
              id={`ayah-${index}`}
              data-current={isCurrent}
              aria-current={isCurrent ? "true" : undefined}
              onClick={() => onSelectAyah(index)}
              className="ayah-row cursor-pointer scroll-mb-32 scroll-mt-[calc(var(--header-h)+4rem)] border-t border-line px-5 pb-6 pt-4 transition-colors duration-300 first:border-t-0 sm:px-7"
            >
              <div className="flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectAyah(index);
                  }}
                  aria-label={`Pilih ayat ${number}`}
                  className="ayah-number press inline-flex h-9 min-w-[2.25rem] items-center justify-center rounded-full px-1.5 text-[13px] font-bold tabular-nums"
                >
                  {number}
                </button>
                {isCurrent && isPlaying && (
                  <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-ink-muted">
                    <AudioLines
                      aria-hidden
                      className="h-4 w-4 text-surah"
                      strokeWidth={2.25}
                    />
                    Sedang dibaca
                  </span>
                )}
              </div>

              <p
                lang="ar"
                dir="rtl"
                className="ayah-arabic mt-2 text-right text-[28px] text-ink sm:text-[34px]"
              >
                {verse.verse.text_uthmani}
              </p>

              <p className="mt-3 max-w-[65ch] text-[16px] leading-[1.65] text-ink-muted sm:text-[17px]">
                {cleanTranslationText(verse.translation)}
              </p>
            </li>
          );
        })}
      </ol>
    </section>
  );
});
