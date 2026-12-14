import type { ReactNode } from "react";

/** Loading placeholder shaped like the reader it stands in for. */
export function ReaderSkeleton() {
  return (
    <div
      className="min-h-[100dvh] bg-ground"
      aria-busy="true"
      aria-label="Memuatkan ayat"
    >
      <div className="mx-auto max-w-[680px] px-4 pt-4 sm:px-6">
        <div className="flex h-10 items-center justify-between">
          <div className="skeleton h-5 w-32 rounded-full" />
          <div className="skeleton h-4 w-20 rounded-full" />
        </div>
        <div className="mt-3 flex gap-1">
          {Array.from({ length: 10 }).map((_, i) => (
            <div
              key={i}
              className="skeleton h-2 rounded-full"
              style={{ flex: i === 0 ? 3.5 : 1 }}
            />
          ))}
        </div>
        <div className="mt-8 overflow-hidden rounded-[22px] bg-surface shadow-card">
          <div className="skeleton h-[124px] rounded-none" />
          {[0, 1].map((i) => (
            <div key={i} className="space-y-3 border-t border-line px-5 py-6">
              <div className="skeleton h-9 w-9 rounded-full" />
              <div className="skeleton ml-auto h-7 w-4/5 rounded-full" />
              <div className="skeleton ml-auto h-7 w-3/5 rounded-full" />
              <div className="skeleton h-4 w-11/12 rounded-full" />
              <div className="skeleton h-4 w-2/3 rounded-full" />
            </div>
          ))}
        </div>
        <p className="sr-only">Memuatkan ayat…</p>
      </div>
    </div>
  );
}

interface ReaderMessageProps {
  title: string;
  children: ReactNode;
  action?: { label: string; onClick: () => void };
}

/** Error and empty states. */
export function ReaderMessage({ title, children, action }: ReaderMessageProps) {
  return (
    <div className="flex min-h-[100dvh] items-center justify-center bg-ground px-4">
      <div className="w-full max-w-[420px] rounded-[22px] bg-surface p-6 shadow-card">
        <h1 className="text-[22px] font-extrabold tracking-[-0.02em] text-ink">
          {title}
        </h1>
        <p className="mt-2 text-[16px] leading-[1.6] text-ink-muted">
          {children}
        </p>
        {action && (
          <button
            type="button"
            onClick={action.onClick}
            className="press mt-5 rounded-2xl bg-surah px-5 py-3 text-[15px] font-bold text-white hover:brightness-110"
          >
            {action.label}
          </button>
        )}
      </div>
    </div>
  );
}
