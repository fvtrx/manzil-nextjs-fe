interface ResumeCardProps {
  surahName: string;
  ayahNumber: number;
  surahColor: string;
  onResume: () => void;
  onDismiss: () => void;
}

/** Offers the ayah where the last recital stopped. */
export function ResumeCard({
  surahName,
  ayahNumber,
  surahColor,
  onResume,
  onDismiss,
}: ResumeCardProps) {
  return (
    <section
      aria-label="Sambung bacaan"
      className="group-enter flex flex-wrap items-center gap-x-4 gap-y-3 rounded-[22px] bg-surface px-5 py-4 shadow-card sm:px-6"
      style={{ ["--surah" as string]: surahColor }}
    >
      <div className="min-w-0 flex-1">
        <p className="text-[16px] font-bold text-ink">Sambung bacaan</p>
        <p className="text-[14px] text-ink-muted">
          Anda berhenti di {surahName}, ayat {ayahNumber}.
        </p>
      </div>
      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={onDismiss}
          className="press rounded-2xl px-3 py-2.5 text-[14px] font-semibold text-ink-muted hover:text-ink"
        >
          Mula dari awal
        </button>
        <button
          type="button"
          onClick={onResume}
          className="press rounded-2xl bg-surah px-4 py-2.5 text-[14px] font-bold text-white hover:brightness-110"
        >
          Sambung
        </button>
      </div>
    </section>
  );
}
