import { Fragment } from "react";
import { cn } from "@/lib/utils";
import type { SurahGroup } from "@/lib/surahs";

interface SurahRailProps {
  groups: SurahGroup[];
  currentGroup: number;
  onSelect: (groupIndex: number) => void;
}

/** Desktop wayfinding: the ten surahs as a list beside the reading column. */
export function SurahRail({ groups, currentGroup, onSelect }: SurahRailProps) {
  return (
    <nav aria-label="Senarai surah">
      <ol className="space-y-1">
        {groups.map((group, i) => {
          const isCurrent = i === currentGroup;
          const isPast = i < currentGroup;
          return (
            <li key={group.chapter}>
              <button
                type="button"
                onClick={() => onSelect(i)}
                aria-current={isCurrent ? "true" : undefined}
                className={cn(
                  "press flex w-full items-start gap-3 rounded-2xl px-3 py-2.5 text-left",
                  isCurrent
                    ? "bg-surface shadow-card"
                    : "hover:bg-[color-mix(in_srgb,var(--surface)_60%,transparent)]",
                )}
              >
                <span
                  aria-hidden
                  className={cn(
                    "flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] text-[14px] font-bold tabular-nums",
                    isCurrent || isPast
                      ? "text-white"
                      : "text-[var(--band-faint-ink)]",
                  )}
                  style={{
                    background:
                      isCurrent || isPast
                        ? group.color
                        : `color-mix(in srgb, ${group.color} var(--band-faint-pct), var(--band-faint-base))`,
                  }}
                >
                  {i + 1}
                </span>
                <span className="min-w-0 flex-1">
                  <span
                    className={cn(
                      "block truncate text-[15px] leading-tight",
                      isCurrent ? "font-bold text-ink" : "font-medium text-ink",
                    )}
                  >
                    {group.name}
                  </span>
                  <span className="mt-0.5 block text-[13px] leading-snug text-ink-muted">
                    {group.rangeLabel.split(", ").map((part, k, all) => (
                      <Fragment key={k}>
                        <span className="whitespace-nowrap">{part}</span>
                        {k < all.length - 1 ? ", " : null}
                      </Fragment>
                    ))}
                  </span>
                </span>
                <span
                  lang="ar"
                  dir="rtl"
                  className="mt-1 shrink-0 font-quran text-[18px] leading-none text-ink-muted"
                >
                  {group.arabic}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
