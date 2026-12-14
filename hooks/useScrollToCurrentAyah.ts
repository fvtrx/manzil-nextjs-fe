import { useEffect, useRef } from "react";

/** Space taken by the sticky header and the floating player. */
const HEADER_BOTTOM_PX = 120;
const PLAYER_CLEARANCE_PX = 110 + 80;

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Keeps the current ayah in view. Moving to a new surah scrolls to its
 * opener; moving within a surah scrolls only when the ayah is out of view.
 * The first render never scrolls.
 *
 * Relies on the DOM ids `surah-{chapter}-opener` and `ayah-{index}`.
 */
export function useScrollToCurrentAyah(
  currentIndex: number,
  groupIndex: number,
  chapter: number | undefined,
) {
  const previousGroup = useRef(groupIndex);
  const hasMounted = useRef(false);

  useEffect(() => {
    if (chapter === undefined) return;
    if (!hasMounted.current) {
      hasMounted.current = true;
      previousGroup.current = groupIndex;
      return;
    }

    const behavior: ScrollBehavior = prefersReducedMotion() ? "auto" : "smooth";
    const changedGroup = previousGroup.current !== groupIndex;
    previousGroup.current = groupIndex;

    requestAnimationFrame(() => {
      const target = changedGroup
        ? document.getElementById(`surah-${chapter}-opener`)
        : document.getElementById(`ayah-${currentIndex}`);
      if (!target) return;

      if (changedGroup) {
        target.scrollIntoView({ behavior, block: "start" });
        return;
      }
      const { top } = target.getBoundingClientRect();
      const outOfView =
        top < HEADER_BOTTOM_PX || top > window.innerHeight - PLAYER_CLEARANCE_PX;
      if (outOfView) target.scrollIntoView({ behavior, block: "start" });
    });
  }, [currentIndex, groupIndex, chapter]);
}
