import { cn } from "@/lib/utils";
import type { SurahGroup } from "@/lib/surahs";

interface SurahBandsProps {
  groups: SurahGroup[];
  currentGroup: number;
  onSelect: (groupIndex: number) => void;
  className?: string;
}

/**
 * The ten surah colours as a single row. Current surah is wide, surahs already
 * recited are solid, upcoming ones are faint. Each band jumps to its surah.
 */
export function SurahBands({
  groups,
  currentGroup,
  onSelect,
  className,
}: SurahBandsProps) {
  return (
    <nav aria-label="Senarai surah" className={className}>
      <ol className="flex gap-1">
        {groups.map((group, i) => {
          const isCurrent = i === currentGroup;
          const isPast = i < currentGroup;
          return (
            <li
              key={group.chapter}
              className={cn(
                "min-w-0 transition-[flex-grow] duration-500 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none",
                isCurrent ? "grow-[3.5]" : "grow",
              )}
              style={{ flexBasis: 0 }}
            >
              <button
                type="button"
                onClick={() => onSelect(i)}
                aria-current={isCurrent ? "true" : undefined}
                aria-label={`${group.name}, ${group.rangeLabel}`}
                title={group.name}
                className="group flex h-7 w-full items-center rounded-full"
              >
                <span
                  className={cn(
                    "block h-2 w-full rounded-full transition-[filter] duration-300 group-hover:brightness-110",
                  )}
                  style={{
                    background:
                      isCurrent || isPast
                        ? group.color
                        : `color-mix(in srgb, ${group.color} var(--band-faint-pct), var(--band-faint-base))`,
                  }}
                />
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
