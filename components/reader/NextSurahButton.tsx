import { ArrowRight } from "lucide-react";

interface NextSurahButtonProps {
  surahName: string;
  onClick: () => void;
}

/** End-of-surah call to action that carries the recital to the next surah. */
export function NextSurahButton({ surahName, onClick }: NextSurahButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="press mt-3 flex w-full items-center justify-between rounded-[22px] bg-surface px-5 py-4 text-left shadow-card sm:px-7"
    >
      <span className="text-[17px] font-bold text-ink">
        Seterusnya: {surahName}
      </span>
      <span
        aria-hidden
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-surah text-white"
      >
        <ArrowRight className="h-5 w-5" strokeWidth={2.25} />
      </span>
    </button>
  );
}
