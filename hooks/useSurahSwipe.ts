import { useEffect, useRef } from "react";

interface UseSurahSwipeOptions {
  /** Bind only once the swipe target is rendered. */
  enabled: boolean;
  canNext: boolean;
  canPrevious: boolean;
  onNext: () => void;
  onPrevious: () => void;
}

/** Scroll-style momentum projection (decelerationRate ~0.998). */
function project(velocityPxPerSec: number, decelerationRate = 0.998) {
  return (
    ((velocityPxPerSec / 1000) * decelerationRate) / (1 - decelerationRate)
  );
}

/** Progressive resistance past an edge instead of a hard stop. */
function rubberband(overshoot: number, dimension: number, constant = 0.55) {
  return (
    (overshoot * dimension * constant) /
    (dimension + constant * Math.abs(overshoot))
  );
}

const DIRECTION_LOCK_PX = 10;
const SETTLE = "transform 420ms cubic-bezier(0.2, 0.9, 0.25, 1.04)";
const EXIT = "transform 220ms cubic-bezier(0.4, 0, 1, 1)";

/**
 * Horizontal touch swipe on the surah group: tracks the finger 1:1, keeps
 * vertical scrolling native (touch-action: pan-y), projects the release
 * velocity to decide, and rubber-bands at the first and last surah.
 */
export function useSurahSwipe<T extends HTMLElement>(
  options: UseSurahSwipeOptions,
) {
  const ref = useRef<T>(null);
  const latest = useRef(options);
  latest.current = options;

  useEffect(() => {
    const el = ref.current;
    if (!options.enabled || !el) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    let pointerId = -1;
    let startX = 0;
    let startY = 0;
    let dx = 0;
    let lock: "x" | "y" | null = null;
    let samples: { x: number; t: number }[] = [];

    const apply = (x: number, transition = "none") => {
      el.style.transition = transition;
      el.style.transform = x ? `translate3d(${x}px, 0, 0)` : "";
    };

    const reset = () => {
      pointerId = -1;
      lock = null;
      dx = 0;
      samples = [];
    };

    const commit = (direction: 1 | -1) => {
      const { onNext, onPrevious } = latest.current;
      const go = direction === -1 ? onNext : onPrevious;

      if (reduceMotion.matches) {
        apply(0);
        go();
        return;
      }

      const width = el.offsetWidth;
      el.dataset.swiping = "true";
      apply(direction * width, EXIT);

      window.setTimeout(() => {
        go();
        // New group enters from the opposite side, along the same path.
        requestAnimationFrame(() => {
          apply(-direction * width * 0.6);
          requestAnimationFrame(() => {
            apply(0, SETTLE);
            window.setTimeout(() => {
              delete el.dataset.swiping;
              el.style.transition = "";
            }, 440);
          });
        });
      }, 200);
    };

    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== "touch" || pointerId !== -1) return;
      pointerId = e.pointerId;
      startX = e.clientX;
      startY = e.clientY;
      samples = [{ x: e.clientX, t: e.timeStamp }];
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerId !== pointerId) return;
      const ddx = e.clientX - startX;
      const ddy = e.clientY - startY;

      if (!lock) {
        if (
          Math.abs(ddx) < DIRECTION_LOCK_PX &&
          Math.abs(ddy) < DIRECTION_LOCK_PX
        )
          return;
        lock = Math.abs(ddx) > Math.abs(ddy) * 1.2 ? "x" : "y";
        if (lock === "x") el.setPointerCapture(e.pointerId);
      }
      if (lock !== "x") return;

      const { canNext, canPrevious } = latest.current;
      const blocked = (ddx < 0 && !canNext) || (ddx > 0 && !canPrevious);
      dx = blocked ? rubberband(ddx, el.offsetWidth) : ddx;

      samples.push({ x: e.clientX, t: e.timeStamp });
      if (samples.length > 6) samples.shift();

      if (!reduceMotion.matches) apply(dx);
    };

    const onUp = (e: PointerEvent) => {
      if (e.pointerId !== pointerId) return;
      if (lock !== "x") {
        reset();
        return;
      }

      const first = samples[0];
      const last = samples[samples.length - 1];
      const dt = last.t - first.t;
      const velocity = dt > 0 ? ((last.x - first.x) / dt) * 1000 : 0;
      const projected = dx + project(velocity);
      const threshold = el.offsetWidth * 0.4;
      const { canNext, canPrevious } = latest.current;

      if (projected < -threshold && canNext) commit(-1);
      else if (projected > threshold && canPrevious) commit(1);
      else apply(0, SETTLE);

      reset();
    };

    const onCancel = (e: PointerEvent) => {
      if (e.pointerId !== pointerId) return;
      if (lock === "x") apply(0, SETTLE);
      reset();
    };

    // Suppress the click that follows a horizontal drag
    const onClickCapture = (e: MouseEvent) => {
      if (el.dataset.swiping === "true") {
        e.stopPropagation();
        e.preventDefault();
      }
    };

    el.addEventListener("pointerdown", onDown);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerup", onUp);
    el.addEventListener("pointercancel", onCancel);
    el.addEventListener("click", onClickCapture, true);

    return () => {
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerup", onUp);
      el.removeEventListener("pointercancel", onCancel);
      el.removeEventListener("click", onClickCapture, true);
    };
  }, [options.enabled]);

  return ref;
}
