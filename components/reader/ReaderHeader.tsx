import type { SurahGroup } from "@/lib/surahs";
import { SurahBands } from "./SurahBands";

interface ReaderHeaderProps {
  currentIndex: number;
  totalVerses: number;
  groups: SurahGroup[];
  currentGroup: number;
  onSelectGroup: (groupIndex: number) => void;
}

/** Sticky wordmark, ayah counter and (below desktop) the surah bands. */
export function ReaderHeader({
  currentIndex,
  totalVerses,
  groups,
  currentGroup,
  onSelectGroup,
}: ReaderHeaderProps) {
  return (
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
            Ayat {currentIndex + 1} / {totalVerses}
          </p>
        </div>
        <SurahBands
          groups={groups}
          currentGroup={currentGroup}
          onSelect={onSelectGroup}
          className="pb-2 lg:hidden"
        />
      </div>
    </header>
  );
}
